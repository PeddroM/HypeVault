import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PlusCircle,
  Heart,
  Folder,
  FileText,
  Pencil,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useMarketplace } from "../context/MarketplaceContext";
import { ProductCard } from "../components/ProductCard";
import "../styles/perfil.css";

export const Perfil = () => {
  const { user, updateProfile } = useAuth();
  const { posts, favorites, toggleFavorite } = useMarketplace();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("resumen");
  const [isEditingFoto, setIsEditingFoto] = useState(false);
  const [isEditingDatos, setIsEditingDatos] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const [formData, setFormData] = useState({
    nombre: user?.nombre || "",
    apellido: user?.apellido || "",
    telefono: user?.telefono || "",
    direccion: user?.direccion || "",
    foto_perfil: user?.foto_perfil || "",
  });

  const misPublicaciones = posts.filter((post) => post.user_id === user?.id);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });

    const result = updateProfile(formData);
    if (!result.ok) {
      setFeedback({ type: "danger", message: result.message });
      return;
    }

    setFeedback({ type: "success", message: result.message });
    setIsEditingFoto(false);
    setIsEditingDatos(false);
  };

  const nombreCompleto =
    `${user?.nombre || ""} ${user?.apellido || ""}`.trim() || "Nombre usuario";

  return (
    <section className="perfil-section py-4 py-md-5">
      <div className="container">
        <h2 className="perfil-page-title text-center mb-4">Perfil</h2>

        <div className="row g-4 align-items-stretch">
         
          <div className="col-12 col-lg-5">
            <div className="perfil-panel h-100 p-4 d-flex flex-column justify-content-center gap-3">
              <button
                type="button"
                className="perfil-action-row"
                onClick={() => navigate("/crear-publicacion")}
              >
                <span className="perfil-action-pill">Nueva publicación</span>
                <PlusCircle size={28} strokeWidth={2} />
              </button>

              <button
                type="button"
                className={`perfil-action-row ${
                  activeSection === "favoritos" ? "is-selected" : ""
                }`}
                onClick={() =>
                  setActiveSection(
                    activeSection === "favoritos" ? "resumen" : "favoritos",
                  )
                }
              >
                <span className="perfil-action-pill">
                  Mis favoritos ({favorites.length})
                </span>
                <Heart size={28} strokeWidth={2} />
              </button>

              <button
                type="button"
                className={`perfil-action-row ${
                  activeSection === "publicaciones" ? "is-selected" : ""
                }`}
                onClick={() =>
                  setActiveSection(
                    activeSection === "publicaciones"
                      ? "resumen"
                      : "publicaciones",
                  )
                }
              >
                <span className="perfil-action-pill">
                  Mis publicaciones ({misPublicaciones.length})
                </span>
                <Folder size={28} strokeWidth={2} />
              </button>

              <button
                type="button"
                className={`perfil-action-row ${
                  activeSection === "compras" ? "is-selected" : ""
                }`}
                onClick={() =>
                  setActiveSection(
                    activeSection === "compras" ? "resumen" : "compras",
                  )
                }
              >
                <span className="perfil-action-pill">Mis compras</span>
                <FileText size={28} strokeWidth={2} />
              </button>
            </div>
          </div>

          
          <div className="col-12 col-lg-7">
            <div className="perfil-panel h-100 p-4 d-flex flex-column align-items-center justify-content-center text-center">
              <div className="position-relative d-inline-flex align-items-center justify-content-center mb-3">
                {user?.foto_perfil ? (
                  <img
                    src={user.foto_perfil}
                    alt={nombreCompleto}
                    className="perfil-avatar-circle"
                  />
                ) : (
                  <div className="perfil-avatar-circle">
                    <UserRound size={64} strokeWidth={1.75} />
                  </div>
                )}

                <button
                  type="button"
                  className="perfil-edit-photo-btn"
                  onClick={() => setIsEditingFoto((prev) => !prev)}
                  title="Editar foto de perfil"
                >
                  <Pencil size={15} />
                  <span className="small fw-semibold">
                    Editar foto de perfil
                  </span>
                </button>
              </div>

              {isEditingFoto && (
                <form
                  onSubmit={handleSaveChanges}
                  className="w-100 mb-3"
                  style={{ maxWidth: "380px" }}
                >
                  <div className="input-group input-group-sm">
                    <input
                      type="url"
                      name="foto_perfil"
                      className="form-control perfil-input"
                      placeholder="Pega la URL de tu foto..."
                      value={formData.foto_perfil}
                      onChange={handleChange}
                    />
                    <button type="submit" className="btn perfil-btn-primary">
                      Guardar
                    </button>
                  </div>
                </form>
              )}

              {feedback.message && (
                <div
                  className={`alert alert-${feedback.type} py-2 small w-100`}
                  style={{ maxWidth: "420px" }}
                  role="alert"
                >
                  {feedback.message}
                </div>
              )}

              {!isEditingDatos ? (
                <div className="d-flex flex-column gap-2 mt-1">
                  <p className="perfil-info-item fw-semibold mb-0">
                    {nombreCompleto}
                  </p>
                  <p className="perfil-info-item mb-0">
                    {user?.email || "Correo electrónico"}
                  </p>
                  <p className="perfil-info-item mb-0">
                    {user?.telefono || "Número telefónico por agregar"}
                  </p>
                  <p className="perfil-info-item mb-2">
                    {user?.direccion || "Dirección por agregar"}
                  </p>

                  <button
                    type="button"
                    className="btn btn-sm perfil-btn-outline align-self-center mt-1"
                    onClick={() => setIsEditingDatos(true)}
                  >
                    Editar datos
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSaveChanges}
                  className="w-100 text-start mt-2"
                  style={{ maxWidth: "440px" }}
                >
                  <div className="row g-2 mb-2">
                    <div className="col-6">
                      <input
                        type="text"
                        name="nombre"
                        className="form-control perfil-input"
                        placeholder="Nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <input
                        type="text"
                        name="apellido"
                        className="form-control perfil-input"
                        placeholder="Apellido"
                        value={formData.apellido}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-2">
                    <input
                      type="tel"
                      name="telefono"
                      className="form-control perfil-input"
                      placeholder="Número telefónico"
                      value={formData.telefono}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="direccion"
                      className="form-control perfil-input"
                      placeholder="Dirección"
                      value={formData.direccion}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="d-flex justify-content-end gap-2">
                    <button
                      type="button"
                      className="btn btn-sm perfil-btn-outline"
                      onClick={() => setIsEditingDatos(false)}
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="btn btn-sm perfil-btn-primary"
                    >
                      Guardar
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

       
        {activeSection === "favoritos" && (
          <div className="perfil-panel p-4 mt-4">
            <h3 className="h5 perfil-page-title mb-3">Mis favoritos</h3>
            {favorites.length === 0 ? (
              <p className="perfil-info-item mb-0">
                Aún no tienes productos guardados en favoritos.
              </p>
            ) : (
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
                {favorites.map((post) => (
                  <div className="col" key={post.id}>
                    <ProductCard post={post} />
                    <button
                      type="button"
                      className="btn btn-sm perfil-btn-outline w-100 mt-2"
                      onClick={() => toggleFavorite(post)}
                    >
                      Quitar de favoritos
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeSection === "publicaciones" && (
          <div className="perfil-panel p-4 mt-4">
            <h3 className="h5 perfil-page-title mb-3">Mis publicaciones</h3>
            {misPublicaciones.length === 0 ? (
              <p className="perfil-info-item mb-0">
                Todavía no has creado publicaciones.
              </p>
            ) : (
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
                {misPublicaciones.map((post) => (
                  <div className="col" key={post.id}>
                    <ProductCard post={post} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeSection === "compras" && (
          <div className="perfil-panel p-4 mt-4">
            <h3 className="h5 perfil-page-title mb-2">Mis compras</h3>
            <p className="perfil-info-item mb-0">
              Aún no registras compras en tu cuenta.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
