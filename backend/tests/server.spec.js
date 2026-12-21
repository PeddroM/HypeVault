const request = require("supertest");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

jest.mock("../consultas", () => ({
  verificarConexion: jest.fn(),
  crearUsuario: jest.fn(),
  obtenerUsuarioPorEmail: jest.fn(),
  obtenerUsuarioPorId: jest.fn(),
}));

const consultas = require("../consultas");
const { secretKey } = require("../secretKey");
const app = require("../index");

describe("API REST HypeVault", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Ruta 1: GET /health/db
  describe("GET /health/db", () => {
    it("responde 200 cuando la base de datos está disponible", async () => {
      consultas.verificarConexion.mockResolvedValue({ now: "2026-12-20" });

      const res = await request(app).get("/health/db");

      expect(res.statusCode).toBe(200);
      expect(res.body.ok).toBe(true);
    });

    it("responde 500 cuando falla la conexión a la base de datos", async () => {
      consultas.verificarConexion.mockRejectedValue(new Error("Sin conexión"));

      const res = await request(app).get("/health/db");

      expect(res.statusCode).toBe(500);
      expect(res.body.ok).toBe(false);
    });
  });

  // Ruta 2: POST /register
  describe("POST /register", () => {
    it("responde 400 si faltan email o password", async () => {
      const res = await request(app)
        .post("/register")
        .send({ email: "diego@test.com" });

      expect(res.statusCode).toBe(400);
    });

    it("responde 409 si el correo ya está registrado", async () => {
      consultas.obtenerUsuarioPorEmail.mockResolvedValue({
        id: 1,
        email: "diego@test.com",
      });

      const res = await request(app)
        .post("/register")
        .send({ email: "diego@test.com", password: "Password123!" });

      expect(res.statusCode).toBe(409);
    });

    it("responde 201 al registrar un usuario nuevo", async () => {
      consultas.obtenerUsuarioPorEmail.mockResolvedValue(null);
      consultas.crearUsuario.mockResolvedValue({
        id: 1,
        nombre: "Diego",
        apellido: "Pérez",
        email: "diego@test.com",
        foto_perfil: "",
      });

      const res = await request(app).post("/register").send({
        nombre: "Diego",
        apellido: "Pérez",
        email: "diego@test.com",
        password: "Password123!",
      });

      expect(res.statusCode).toBe(201);
      expect(res.body.ok).toBe(true);
    });
  });

  // Ruta 3: POST /login
  describe("POST /login", () => {
    it("responde 400 si faltan credenciales", async () => {
      const res = await request(app).post("/login").send({});

      expect(res.statusCode).toBe(400);
    });

    it("responde 401 si la contraseña no coincide", async () => {
      const hash = bcrypt.hashSync("PasswordCorrecta1!", 10);
      consultas.obtenerUsuarioPorEmail.mockResolvedValue({
        id: 1,
        email: "diego@test.com",
        password: hash,
      });

      const res = await request(app)
        .post("/login")
        .send({ email: "diego@test.com", password: "PasswordMala" });

      expect(res.statusCode).toBe(401);
    });

    it("responde 200 y entrega un token JWT con credenciales válidas", async () => {
      const hash = bcrypt.hashSync("PasswordCorrecta1!", 10);
      consultas.obtenerUsuarioPorEmail.mockResolvedValue({
        id: 1,
        nombre: "Diego",
        apellido: "Pérez",
        email: "diego@test.com",
        password: hash,
        foto_perfil: "",
      });

      const res = await request(app)
        .post("/login")
        .send({ email: "diego@test.com", password: "PasswordCorrecta1!" });

      expect(res.statusCode).toBe(200);
      expect(res.body.token).toBeDefined();
    });
  });

  // Ruta 4: GET /perfil
  describe("GET /perfil", () => {
    it("responde 401 si no se envía cabecera Authorization", async () => {
      const res = await request(app).get("/perfil");

      expect(res.statusCode).toBe(401);
    });

    it("responde 401 si el token es inválido", async () => {
      const res = await request(app)
        .get("/perfil")
        .set("Authorization", "Bearer token-invalido");

      expect(res.statusCode).toBe(401);
    });

    it("responde 404 si el usuario del token no existe", async () => {
      const token = jwt.sign({ id: 99, email: "noexiste@test.com" }, secretKey);
      consultas.obtenerUsuarioPorId.mockResolvedValue(null);

      const res = await request(app)
        .get("/perfil")
        .set("Authorization", `Bearer ${token}`);

      expect(res.statusCode).toBe(404);
    });

    it("responde 200 con los datos del usuario cuando el token es válido", async () => {
      const token = jwt.sign({ id: 1, email: "diego@test.com" }, secretKey);
      consultas.obtenerUsuarioPorId.mockResolvedValue({
        id: 1,
        nombre: "Diego",
        apellido: "Pérez",
        email: "diego@test.com",
      });

      const res = await request(app)
        .get("/perfil")
        .set("Authorization", `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.user.email).toBe("diego@test.com");
    });
  });
});
