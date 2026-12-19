const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const { secretKey } = require("./secretKey");
const { verificarCredenciales, validarToken } = require("./middlewares");
const {
  verificarConexion,
  crearUsuario,
  obtenerUsuarioPorEmail,
  obtenerUsuarioPorId,
} = require("./consultas");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get("/health/db", async (req, res) => {
  try {
    const db = await verificarConexion();
    res.json({ ok: true, db });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Registro de usuario
app.post("/register", verificarCredenciales, async (req, res) => {
  try {
    const {
      nombre,
      apellido,
      fecha_nacimiento,
      genero,
      email,
      password,
      foto_perfil,
    } = req.body;

    const existe = await obtenerUsuarioPorEmail(email);
    if (existe) {
      return res
        .status(409)
        .json({ ok: false, message: "Ese correo ya está registrado." });
    }

    const passwordEncriptada = bcrypt.hashSync(password, 10);
    const nuevoUsuario = await crearUsuario({
      nombre: nombre || "",
      apellido: apellido || "",
      fecha_nacimiento: fecha_nacimiento || null,
      genero: genero || null,
      email,
      password: passwordEncriptada,
      foto_perfil: foto_perfil || "",
    });

    res.status(201).json({ ok: true, user: nuevoUsuario });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: "Error al registrar usuario",
      error: error.message,
    });
  }
});

// Login y generación de token JWT
app.post("/login", verificarCredenciales, async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await obtenerUsuarioPorEmail(email);
    if (!usuario) {
      return res
        .status(401)
        .json({ ok: false, message: "Correo o contraseña incorrectos." });
    }

    const passwordValida = bcrypt.compareSync(password, usuario.password);
    if (!passwordValida) {
      return res
        .status(401)
        .json({ ok: false, message: "Correo o contraseña incorrectos." });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      secretKey,
      { expiresIn: "2h" }
    );

    res.status(200).json({
      ok: true,
      token,
      user: {
        id: usuario.id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        foto_perfil: usuario.foto_perfil,
      },
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: "Error al iniciar sesión",
      error: error.message,
    });
  }
});

// Ruta protegida con validarToken
app.get("/perfil", validarToken, async (req, res) => {
  try {
    const usuario = await obtenerUsuarioPorId(req.user.id);
    if (!usuario) {
      return res
        .status(404)
        .json({ ok: false, message: "Usuario no encontrado." });
    }
    res.status(200).json({ ok: true, user: usuario });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: "Error al obtener perfil",
      error: error.message,
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;