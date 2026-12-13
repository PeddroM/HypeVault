import { Link } from "react-router-dom";
import { HeartOff, Trash2 } from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext";
import { ProductCard } from "../components/ProductCard";

export const Favorites = () => {
  const { favorites, toggleFavorite } = useMarketplace();

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold mb-1">Mis favoritos</h1>
        <p style={{ color: "var(--text-muted)" }}>
          Productos guardados en tu lista ({favorites.length}).
        </p>
      </div>

      {favorites.length === 0 ? (
        <div
          className="text-center p-5"
          style={{
            backgroundColor: "var(--bg-card)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-color)",
          }}
        >
          <HeartOff size={48} className="mb-3" style={{ color: "var(--accent-soft)" }} />
          <h4>Aún no tienes favoritos</h4>
          <p style={{ color: "var(--text-muted)" }}>
            Entra al detalle de cualquier producto y presiona el corazón para guardarlo aquí.
          </p>
          <Link to="/galeria" className="btn-brand text-decoration-none d-inline-block mt-2">
            Explorar galería
          </Link>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {favorites.map((post) => (
            <div className="col d-flex flex-column gap-2" key={post.id}>
              <ProductCard post={post} />
              <button
                onClick={() => toggleFavorite(post)}
                className="btn btn-outline-danger btn-sm d-inline-flex align-items-center justify-content-center gap-1"
              >
                <Trash2 size={14} /> Quitar de favoritos
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};