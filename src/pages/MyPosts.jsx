import { Link } from "react-router-dom";
import { Plus, Trash2, Eye, PackageOpen } from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext";

export const MyPosts = () => {
  const { posts, setPosts, user } = useMarketplace();

  // Filtra las publicaciones del usuario activo (fallback a user_id 1 si aún no hay login conectado)
  const activeUserId = user?.id || 1;
  const myPosts = posts.filter((post) => String(post.user_id) === String(activeUserId));

  const handleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="fw-bold mb-1">Mis publicaciones</h1>
          <p className="mb-0" style={{ color: "var(--text-muted)" }}>
            Gestiona los productos que tienes publicados en el catálogo.
          </p>
        </div>

        <Link
          to="/crear-publicacion"
          className="btn-brand text-decoration-none d-inline-flex align-items-center gap-2"
        >
          <Plus size={18} /> Nueva publicación
        </Link>
      </div>

      {myPosts.length === 0 ? (
        <div
          className="text-center p-5"
          style={{
            backgroundColor: "var(--bg-card)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-color)",
          }}
        >
          <PackageOpen size={48} className="mb-3" style={{ color: "var(--accent-soft)" }} />
          <h4>No tienes publicaciones activas</h4>
          <p style={{ color: "var(--text-muted)" }}>
            Sube tu primer artículo y comienza a vender en HypeVault.
          </p>
          <Link to="/crear-publicacion" className="btn-brand text-decoration-none d-inline-block mt-2">
            Crear publicación
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {myPosts.map((post) => (
            <div key={post.id} className="col-12 col-md-6 col-lg-4">
              <div
                className="card h-100 border-0 shadow-sm"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                }}
              >
                <img
                  src={post.img_url}
                  alt={post.titulo}
                  className="card-img-top object-fit-cover"
                  style={{ height: "220px" }}
                />
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span
                        className="badge"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          color: "var(--accent-primary)",
                        }}
                      >
                        {post.categoria}
                      </span>
                      <span className="small text-muted">Stock: {post.stock}</span>
                    </div>
                    <h5 className="card-title fw-bold">{post.titulo}</h5>
                    <p className="fw-bold mb-3" style={{ color: "var(--accent-primary)" }}>
                      ${post.precio.toLocaleString("es-CL")}
                    </p>
                  </div>

                  <div
                    className="d-flex gap-2 pt-2 border-top"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <Link
                      to={`/producto/${post.id}`}
                      className="btn btn-outline-dark btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1"
                    >
                      <Eye size={16} /> Ver
                    </Link>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="btn btn-outline-danger btn-sm d-inline-flex align-items-center justify-content-center gap-1"
                    >
                      <Trash2 size={16} /> Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};