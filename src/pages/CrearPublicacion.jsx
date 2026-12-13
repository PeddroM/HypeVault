import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useMarketplace } from "../context/MarketplaceContext";
import "../styles/crear-publicacion.css";

export const CrearPublicacion = () => {
  const { user } = useAuth();
  const marketplace = useMarketplace();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    titulo: "",
    categoria: "",
    precio: "",
    estado: "",
    descripcion: "",
    imagen: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        imagen: typeof reader.result === "string" ? reader.result : "",
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.titulo.trim() ||
      !formData.categoria ||
      !formData.precio ||
      !formData.estado
    ) {
      setError("Completa al menos título, categoría, precio y estado.");
      return;
    }

    const newPost = {
      id: Date.now(),
      titulo: formData.titulo.trim(),
      categoria: formData.categoria,
      precio: Number(formData.precio),
      estado: formData.estado,
      descripcion: formData.descripcion.trim(),
      imagen:
        formData.imagen ||
        "https://placehold.co/600x600/f6f2eb/4a3525?text=HypeVault",
      user_id: user?.id || null,
      autor: user ? `${user.nombre} ${user.apellido || ""}`.trim() : "Usuario",
      createdAt: new Date().toISOString(),
    };

    if (typeof marketplace.addPost === "function") {
      marketplace.addPost(newPost);
    } else if (typeof marketplace.createPost === "function") {
      marketplace.createPost(newPost);
    } else if (typeof marketplace.setPosts === "function") {
      marketplace.setPosts((prev) => [newPost, ...prev]);
    } else {
      const saved = JSON.parse(localStorage.getItem("hypevault_posts") || "[]");
      localStorage.setItem(
        "hypevault_posts",
        JSON.stringify([newPost, ...saved]),
      );
    }

    navigate("/galeria");
  };

  return (
    <section className="crear-pub-section py-4 py-md-5">
      <div className="container">
        <h2 className="crear-pub-title text-center mb-4">Crear publicación</h2>

        {error && (
          <div
            className="alert alert-danger py-2 small text-center mx-auto mb-4"
            style={{ maxWidth: "600px" }}
            role="alert"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="crear-pub-frame p-4 p-md-5">
          <div className="row g-4 align-items-stretch">
           
            <div className="col-12 col-lg-6 d-flex flex-column justify-content-between align-items-center gap-4">
              <div
                role="button"
                tabIndex={0}
                className="crear-pub-dropzone w-100 d-flex flex-column align-items-center justify-content-center p-3 text-center"
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
              >
                {formData.imagen ? (
                  <img
                    src={formData.imagen}
                    alt="Vista previa del producto"
                    className="crear-pub-preview-img mb-2"
                  />
                ) : (
                  <div className="crear-pub-plus-circle mb-3">
                    <Plus size={44} strokeWidth={2.2} />
                  </div>
                )}

                <span className="crear-pub-dropzone-text">
                  {formData.imagen
                    ? "Cambiar imagen del producto"
                    : "Cargar imagen del producto"}
                </span>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="d-none"
                  onChange={handleFileChange}
                />
              </div>

              <input
                type="url"
                name="imagen"
                className="form-control crear-pub-input crear-pub-url-input"
                placeholder="O pega aquí la URL de la imagen (opcional)"
                aria-label="URL de la imagen"
                value={
                  formData.imagen.startsWith("data:") ? "" : formData.imagen
                }
                onChange={handleChange}
              />

              <button type="submit" className="btn crear-pub-submit-btn">
                Publicar
              </button>
            </div>

        
            <div className="col-12 col-lg-6 d-flex flex-column gap-3">
              <input
                type="text"
                name="titulo"
                className="form-control crear-pub-input"
                placeholder="Título publicación"
                aria-label="Título publicación"
                value={formData.titulo}
                onChange={handleChange}
                required
              />

              <select
                name="categoria"
                className="form-select crear-pub-input"
                aria-label="Categoría"
                value={formData.categoria}
                onChange={handleChange}
                required
              >
                <option value="">Categoría</option>
                <option value="Zapatillas">Zapatillas</option>
                <option value="Polerones / Hoodies">Polerones / Hoodies</option>
                <option value="Chaquetas">Chaquetas</option>
                <option value="Pantalones">Pantalones</option>
                <option value="Poleras">Poleras</option>
                <option value="Accesorios">Accesorios</option>
              </select>

              <input
                type="number"
                name="precio"
                min="0"
                step="any"
                className="form-control crear-pub-input"
                placeholder="Precio"
                aria-label="Precio"
                value={formData.precio}
                onChange={handleChange}
                required
              />

              <select
                name="estado"
                className="form-select crear-pub-input"
                aria-label="Estado"
                value={formData.estado}
                onChange={handleChange}
                required
              >
                <option value="">Estado</option>
                <option value="Nuevo con etiqueta">Nuevo con etiqueta</option>
                <option value="Como nuevo">Como nuevo</option>
                <option value="Usado - Buen estado">Usado - Buen estado</option>
                <option value="Usado - Detalles leves">
                  Usado - Detalles leves
                </option>
              </select>

              <textarea
                name="descripcion"
                rows={6}
                className="form-control crear-pub-input crear-pub-textarea flex-grow-1"
                placeholder="Descripción del producto"
                aria-label="Descripción del producto"
                value={formData.descripcion}
                onChange={handleChange}
              />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
