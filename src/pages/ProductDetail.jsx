import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  ArrowLeft,
  Tag,
  Truck,
  Package,
  ShieldCheck,
} from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext";

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { posts, user, favorites, toggleFavorite, cart, setCart } =
    useMarketplace();
  const [addedFeedback, setAddedFeedback] = useState(false);

  const post = posts.find((item) => String(item.id) === String(id));

  if (!post) {
    return (
      <div className="container py-5 text-center">
        <h2>Producto no encontrado</h2>
        <p className="text-muted">
          La publicación que buscas no existe o fue eliminada.
        </p>
        <button className="btn-brand mt-3" onClick={() => navigate("/galeria")}>
          Volver a la galería
        </button>
      </div>
    );
  }

  const isFavorite = favorites.some((fav) => fav.id === post.id);
  const isOwner = user && String(user.id) === String(post.user_id);

  // Calcula cuánto de este producto ya está en el carrito para respetar el stock
  const itemInCart = cart.find((item) => item.id === post.id);
  const currentQtyInCart = itemInCart ? itemInCart.quantity : 0;
  const availableStock = post.stock - currentQtyInCart;

  const handleAddToCart = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (availableStock <= 0) return;

    if (itemInCart) {
      setCart(
        cart.map((item) =>
          item.id === post.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...post, quantity: 1 }]);
    }

    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="container py-5">
      <button
        className="btn btn-link text-decoration-none d-inline-flex align-items-center gap-2 mb-4 p-0"
        style={{ color: "var(--text-muted)" }}
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} /> Volver atrás
      </button>

      <div
        className="row g-4 p-4 shadow-sm"
        style={{
          backgroundColor: "var(--bg-card)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border-color)",
        }}
      >
        {/* Imagen */}
        <div className="col-12 col-md-6">
          <div
            className="overflow-hidden d-flex align-items-center justify-content-center"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderRadius: "var(--radius-md)",
              height: "420px",
            }}
          >
            <img
              src={post.img_url}
              alt={post.titulo}
              className="w-100 h-100 object-fit-cover"
            />
          </div>
        </div>

        {/* Detalle */}
        <div className="col-12 col-md-6 d-flex flex-column justify-content-between">
          <div>
            <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
              <div className="d-flex flex-wrap gap-2">
                <span
                  className="badge px-3 py-2"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    color: "var(--accent-primary)",
                  }}
                >
                  <Tag size={14} className="me-1" />
                  {post.categoria}
                </span>
                <span className="badge bg-dark px-3 py-2">{post.estado}</span>
                {post.envio_gratis && (
                  <span className="badge bg-success px-3 py-2 d-inline-flex align-items-center gap-1">
                    <Truck size={14} /> Envío gratis
                  </span>
                )}
              </div>

              <button
                onClick={() => toggleFavorite(post)}
                className="btn border d-flex align-items-center justify-content-center"
                style={{
                  borderRadius: "50%",
                  width: "42px",
                  height: "42px",
                  borderColor: "var(--border-color)",
                  backgroundColor: isFavorite ? "#fee2e2" : "transparent",
                }}
                title={
                  isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"
                }
              >
                <Heart
                  size={20}
                  fill={isFavorite ? "#dc2626" : "none"}
                  color={isFavorite ? "#dc2626" : "var(--text-main)"}
                />
              </button>
            </div>

            <h1 className="fw-bold mb-2">{post.titulo}</h1>
            <h3
              className="fw-bold mb-4"
              style={{ color: "var(--accent-primary)" }}
            >
              ${post.precio.toLocaleString("es-CL")}
            </h3>

            <p style={{ color: "var(--text-muted)", lineHeight: "1.6" }}>
              {post.descripcion}
            </p>

            <hr style={{ borderColor: "var(--border-color)" }} />

            <div
              className="d-flex flex-column gap-2 small"
              style={{ color: "var(--text-muted)" }}
            >
              <div className="d-flex align-items-center gap-2">
                <Package size={16} />
                <span>
                  Stock disponible: <strong>{availableStock} unidad(es)</strong>
                </span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <ShieldCheck size={16} />
                <span>Compra protegida HypeVault</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3">
            {isOwner ? (
              <div className="alert alert-secondary mb-0 text-center">
                Esta publicación te pertenece. Puedes administrarla en{" "}
                <strong>Mis publicaciones</strong>.
              </div>
            ) : (
              <button
                className="btn-brand w-100 d-flex align-items-center justify-content-center gap-2 py-3"
                onClick={handleAddToCart}
                disabled={availableStock <= 0}
              >
                <ShoppingCart size={20} />
                {availableStock <= 0
                  ? "Sin stock disponible"
                  : addedFeedback
                    ? "¡Agregado al carrito!"
                    : "Agregar al carrito"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
