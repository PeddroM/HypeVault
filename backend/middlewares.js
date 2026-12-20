const jwt = require("jsonwebtoken");
const { secretKey } = require("./secretKey");

const verificarCredenciales = (req, res, next) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res
      .status(400)
      .json({ ok: false, message: "Faltan credenciales (email y password)." });
  }
  next();
};

const validarToken = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    if (!authHeader) {
      return res
        .status(401)
        .json({ ok: false, message: "Token no proporcionado." });
    }

    const [scheme, token] = authHeader.split(" ");
    if (scheme !== "Bearer" || !token) {
      return res
        .status(401)
        .json({ ok: false, message: "Formato de token inválido." });
    }

    const payload = jwt.verify(token, secretKey);
    req.user = payload;
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ ok: false, message: "Token inválido o expirado." });
  }
};

module.exports = { verificarCredenciales, validarToken };
