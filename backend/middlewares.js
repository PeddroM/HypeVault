const jwt = require("jsonwebtoken");
const { secretKey } = require("./secretKey");

const verificarCredenciales = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Faltan credenciales (email o password)" });
  }
  next();
};

const validarToken = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    if (!authHeader) {
      return res.status(401).json({ message: "Token no proporcionado" });
    }

    const token = authHeader.split(" ")[1]; // Formato: "Bearer <token>"
    if (!token) {
      return res.status(401).json({ message: "Formato de token inválido" });
    }

    const payload = jwt.verify(token, secretKey);
    req.user = payload; // Queda disponible en la ruta (req.user.id, req.user.email)
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
};

module.exports = { verificarCredenciales, validarToken };