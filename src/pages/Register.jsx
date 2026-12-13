import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

export const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    dia: "",
    mes: "",
    anio: "",
    genero: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const dias = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
  const meses = [
    { value: "01", label: "Enero" },
    { value: "02", label: "Febrero" },
    { value: "03", label: "Marzo" },
    { value: "04", label: "Abril" },
    { value: "05", label: "Mayo" },
    { value: "06", label: "Junio" },
    { value: "07", label: "Julio" },
    { value: "08", label: "Agosto" },
    { value: "09", label: "Septiembre" },
    { value: "10", label: "Octubre" },
    { value: "11", label: "Noviembre" },
    { value: "12", label: "Diciembre" },
  ];
  const currentYear = new Date().getFullYear();
  const anios = Array.from({ length: 90 }, (_, i) => String(currentYear - 14 - i));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const fecha_nacimiento =
      formData.dia && formData.mes && formData.anio
        ? `${formData.anio}-${formData.mes}-${formData.dia}`
        : "";

    const result = register({
      nombre: formData.nombre,
      apellido: formData.apellido,
      fecha_nacimiento,
      genero: formData.genero,
      email: formData.email,
      password: formData.password,
    });

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate("/galeria");
  };

  return (
    <section className="auth-section py-5">
      <div className="container">
        <div className="auth-container auth-container-register mx-auto">
          <h2 className="auth-title text-center mb-2">Crea una cuenta</h2>
          <p className="auth-subtitle text-center mb-4">
            Únete a HypeVault y descubre piezas únicas de streetwear
          </p>

          {error && (
            <div className="alert alert-danger py-2 small text-center" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
            {/* Nombre y Apellido */}
            <div className="row g-3">
              <div className="col-12 col-sm-6">
                <input
                  type="text"
                  name="nombre"
                  className="form-control auth-input"
                  placeholder="Nombre"
                  aria-label="Nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12 col-sm-6">
                <input
                  type="text"
                  name="apellido"
                  className="form-control auth-input"
                  placeholder="Apellido"
                  aria-label="Apellido"
                  value={formData.apellido}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Fecha de nacimiento: Día / Mes / Año */}
            <div>
              <label className="form-label auth-label d-block text-center mb-2">
                Fecha de nacimiento
              </label>
              <div className="row g-2">
                <div className="col-4">
                  <select
                    name="dia"
                    className="form-select auth-input"
                    aria-label="Día"
                    value={formData.dia}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Día</option>
                    {dias.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-4">
                  <select
                    name="mes"
                    className="form-select auth-input"
                    aria-label="Mes"
                    value={formData.mes}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Mes</option>
                    {meses.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-4">
                  <select
                    name="anio"
                    className="form-select auth-input"
                    aria-label="Año"
                    value={formData.anio}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Año</option>
                    {anios.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Género, Correo y Contraseña */}
            <div className="d-flex flex-column align-items-center gap-3">
              <select
                name="genero"
                className="form-select auth-input auth-input-narrow"
                aria-label="Selecciona tu género"
                value={formData.genero}
                onChange={handleChange}
                required
              >
                <option value="">Selecciona tu género</option>
                <option value="Femenino">Femenino</option>
                <option value="Masculino">Masculino</option>
              </select>

              <input
                type="email"
                name="email"
                className="form-control auth-input auth-input-narrow"
                placeholder="Correo electrónico"
                aria-label="Correo electrónico"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                className="form-control auth-input auth-input-narrow"
                placeholder="Contraseña"
                aria-label="Contraseña"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button type="submit" className="btn auth-btn-primary mt-2">
                Registrar
              </button>

              <Link to="/login" className="auth-link small">
                Ya tengo una cuenta
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};