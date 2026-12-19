require("dotenv").config();

const secretKey = process.env.JWT_SECRET || "clave_secreta_hypevault_2026";

module.exports = { secretKey };