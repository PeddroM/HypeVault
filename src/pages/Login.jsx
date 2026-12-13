import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const result = login(email, password);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate("/galeria");
  };

  return (
    <section className="auth-section py-5">
      <div className="container">
        <div className="auth-container mx-auto">
          <h2 className="auth-title text-center mb-4">Inicia sesión</h2>

          {error && (
            <div
              className="alert alert-danger py-2 small text-center"
              role="alert"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
            <input
              type="email"
              className="form-control auth-input"
              placeholder="Correo electrónico"
              aria-label="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              className="form-control auth-input"
              placeholder="Contraseña"
              aria-label="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="d-flex flex-column align-items-center gap-3 mt-2">
              <button type="submit" className="btn auth-btn-primary">
                Iniciar sesión
              </button>

              <Link to="/login" className="auth-link small">
                ¿Olvidaste tu contraseña?
              </Link>

              <Link to="/register" className="btn auth-btn-secondary">
                Crear una cuenta
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
