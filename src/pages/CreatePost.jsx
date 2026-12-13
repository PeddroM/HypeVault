import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext";

export const CreatePost = () => {
  const navigate = useNavigate();
  const { posts, setPosts, user } = useMarketplace();

  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    categoria: "Zapatillas",
    precio: "",
    estado: "Nuevo",
    stock: 1,
    envio_gratis: false,
    img_url: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.titulo.trim() ||
      !formData.precio ||
      !formData.img_url.trim()
    ) {
      setError("Por favor completa título, precio y URL de la imagen.");
      return;
    }

    if (Number(formData.precio) <= 0 || Number(formData.stock) <= 0) {
      setError("El precio y el stock deben ser mayores a 0.");
      return;
    }

    const newPost = {
      id: Date.now(),
      user_id: user?.id || 1,
      titulo: formData.titulo.trim(),
      descripcion: formData.descripcion.trim(),
      categoria: formData.categoria,
      precio: Number(formData.precio),
      estado: formData.estado,
      stock: Number(formData.stock),
      envio_gratis: formData.envio_gratis,
      img_url: formData.img_url.trim(),
    };

    setPosts([newPost, ...posts]);
    navigate("/mis-publicaciones");
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div
            className="p-4 p-md-5 shadow-sm"
            style={{
              backgroundColor: "var(--bg-card)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-color)",
            }}
          >
            <h2 className="fw-bold mb-1">Crear nueva publicación</h2>
            <p className="mb-4" style={{ color: "var(--text-muted)" }}>
              Publica tus zapatillas, ropa o accesorios en HypeVault.
            </p>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Título *</label>
                <input
                  type="text"
                  name="titulo"
                  className="form-control"
                  placeholder="Ej: Air Jordan 4 Retro Military Black"
                  value={formData.titulo}
                  onChange={handleChange}
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Categoría</label>
                  <select
                    name="categoria"
                    className="form-select"
                    value={formData.categoria}
                    onChange={handleChange}
                  >
                    <option value="Zapatillas">Zapatillas</option>
                    <option value="Ropa">Ropa</option>
                    <option value="Accesorios">Accesorios</option>
                  </select>
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Estado</label>
                  <select
                    name="estado"
                    className="form-select"
                    value={formData.estado}
                    onChange={handleChange}
                  >
                    <option value="Nuevo">Nuevo</option>
                    <option value="Usado">Usado</option>
                  </select>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Precio (CLP) *
                  </label>
                  <input
                    type="number"
                    name="precio"
                    className="form-control"
                    placeholder="Ej: 150000"
                    value={formData.precio}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Stock disponible *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    min="1"
                    className="form-control"
                    value={formData.stock}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  URL de la imagen *
                </label>
                <input
                  type="url"
                  name="img_url"
                  className="form-control"
                  placeholder="https://..."
                  value={formData.img_url}
                  onChange={handleChange}
                />
              </div>

              {formData.img_url && (
                <div
                  className="mb-3 p-2 text-center"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderRadius: "var(--radius-md)",
                  }}
                >
                  <img
                    src={formData.img_url}
                    alt="Vista previa"
                    style={{ maxHeight: "200px", objectFit: "contain" }}
                    onError={(e) => (e.target.style.display = "none")}
                  />
                </div>
              )}

              <div className="mb-3">
                <label className="form-label fw-semibold">Descripción</label>
                <textarea
                  name="descripcion"
                  rows="3"
                  className="form-control"
                  placeholder="Describe talla, condición, accesorios incluidos..."
                  value={formData.descripcion}
                  onChange={handleChange}
                />
              </div>

              <div className="form-check form-switch mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="envioGratisCrear"
                  name="envio_gratis"
                  checked={formData.envio_gratis}
                  onChange={handleChange}
                />
                <label
                  className="form-check-label fw-semibold"
                  htmlFor="envioGratisCrear"
                >
                  Ofrecer envío gratis
                </label>
              </div>

              <div className="d-flex gap-3 justify-content-end">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => navigate(-1)}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-brand d-inline-flex align-items-center gap-2"
                >
                  <PlusCircle size={18} /> Publicar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
