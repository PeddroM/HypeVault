const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { verificarConexion } = require("./consultas");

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

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;
