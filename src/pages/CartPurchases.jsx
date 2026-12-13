import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Trash2, CheckCircle2, PackageCheck, Plus, Minus } from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext";

export const CartPurchases = () => {
  const { cart, setCart, posts, setPosts } = useMarketplace();
  const [activeTab, setActiveTab] = useState("cart"); // "cart" | "purchases"
  const [purchases, setPurchases] = useState([]);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const totalAmount = cart.reduce(
    (acc, item) => acc + item.precio * (item.quantity || 1),
    0
  );

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      setCart(cart.filter((item) => item.id !== id));
      return;
    }

    setCart(
      cart.map((item) => {
        if (item.id !== id) return item;
        const maxAllowed = item.stock || 99;
        return { ...item, quantity: Math.min(newQty, maxAllowed) };
      })
    );
  };

  const handleRemoveItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    // 1. Registrar la orden en el historial local
    const newOrder = {
      id: Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString("es-CL"),
      items: [...cart],
      total: totalAmount,
    };
    setPurchases([newOrder, ...purchases]);

    // 2. Descontar stock de los productos comprados
    const updatedPosts = posts.map((post) => {
      const purchasedItem = cart.find((item) => item.id === post.id);
      if (!purchasedItem) return post;
      return {
        ...post,
        stock: Math.max(0, post.stock - (purchasedItem.quantity || 1)),
      };
    });
    setPosts(updatedPosts);

    // 3. Vaciar carrito y mostrar confirmación
    setCart([]);
    setPurchaseSuccess(true);
    setTimeout(() => {
      setPurchaseSuccess(false);
      setActiveTab("purchases");
    }, 1600);
  };

  return (
    <div className="container py-5">
      <h1 className="fw-bold mb-4">Carrito y Mis Compras</h1>

      {/* Pestañas */}
      <div
        className="d-flex gap-2 mb-4 border-bottom pb-3"
        style={{ borderColor: "var(--border-color)" }}
      >
        <button
          className={activeTab === "cart" ? "btn-brand" : "btn btn-outline-secondary"}
          onClick={() => setActiveTab("cart")}
        >
          Carrito ({totalItems})
        </button>
        <button
          className={activeTab === "purchases" ? "btn-brand" : "btn btn-outline-secondary"}
          onClick={() => setActiveTab("purchases")}
        >
          Mis Compras ({purchases.length})
        </button>
      </div>

      {purchaseSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2">
          <CheckCircle2 size={20} />
          <span>¡Compra realizada con éxito! Redirigiendo a tu historial...</span>
        </div>
      )}

      {/* TAB 1: CARRITO */}
      {activeTab === "cart" && (
        <>
          {cart.length === 0 ? (
            <div
              className="text-center p-5"
              style={{
                backgroundColor: "var(--bg-card)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-color)",
              }}
            >
              <ShoppingBag size={48} className="mb-3" style={{ color: "var(--accent-soft)" }} />
              <h4>Tu carrito está vacío</h4>
              <p style={{ color: "var(--text-muted)" }}>
                Agrega zapatillas, ropa o accesorios desde el catálogo.
              </p>
              <Link to="/galeria" className="btn-brand text-decoration-none d-inline-block mt-2">
                Ir a la galería
              </Link>
            </div>
          ) : (
            <div className="row g-4">
              <div className="col-12 col-lg-8">
                <div className="d-flex flex-column gap-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 d-flex align-items-center justify-content-between gap-3 shadow-sm"
                      style={{
                        backgroundColor: "var(--bg-card)",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid var(--border-color)",
                      }}
                    >
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={item.img_url}
                          alt={item.titulo}
                          className="object-fit-cover"
                          style={{ width: "80px", height: "80px", borderRadius: "8px" }}
                        />
                        <div>
                          <h6 className="fw-bold mb-1">{item.titulo}</h6>
                          <p className="mb-0 fw-semibold" style={{ color: "var(--accent-primary)" }}>
                            ${item.precio.toLocaleString("es-CL")}
                          </p>
                          <small className="text-muted">Stock máx: {item.stock}</small>
                        </div>
                      </div>

                      <div className="d-flex align-items-center gap-3">
                        <div className="d-flex align-items-center gap-2">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() =>
                              handleUpdateQuantity(item.id, (item.quantity || 1) - 1)
                            }
                          >
                            <Minus size={14} />
                          </button>
                          <span className="fw-bold">{item.quantity || 1}</span>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            disabled={(item.quantity || 1) >= item.stock}
                            onClick={() =>
                              handleUpdateQuantity(item.id, (item.quantity || 1) + 1)
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleRemoveItem(item.id)}
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resumen */}
              <div className="col-12 col-lg-4">
                <div
                  className="p-4 shadow-sm"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <h5 className="fw-bold mb-3">Resumen del pedido</h5>
                  <div className="d-flex justify-content-between mb-2">
                    <span style={{ color: "var(--text-muted)" }}>Productos ({totalItems})</span>
                    <span>${totalAmount.toLocaleString("es-CL")}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span style={{ color: "var(--text-muted)" }}>Envío</span>
                    <span className="text-success fw-semibold">Gratis</span>
                  </div>
                  <hr style={{ borderColor: "var(--border-color)" }} />
                  <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                    <span>Total</span>
                    <span>${totalAmount.toLocaleString("es-CL")}</span>
                  </div>
                  <button className="btn-brand w-100 py-3" onClick={handleCheckout}>
                    Confirmar compra
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* TAB 2: MIS COMPRAS */}
      {activeTab === "purchases" && (
        <>
          {purchases.length === 0 ? (
            <div
              className="text-center p-5"
              style={{
                backgroundColor: "var(--bg-card)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-color)",
              }}
            >
              <PackageCheck size={48} className="mb-3" style={{ color: "var(--accent-soft)" }} />
              <h4>Aún no tienes compras registradas</h4>
              <p style={{ color: "var(--text-muted)" }}>
                Aquí aparecerán tus pedidos confirmados.
              </p>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {purchases.map((order) => (
                <div
                  key={order.id}
                  className="p-4 shadow-sm"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <span className="badge bg-success me-2">Completada</span>
                      <span className="small text-muted">
                        Orden #{order.id} • {order.date}
                      </span>
                    </div>
                    <span className="fw-bold">${order.total.toLocaleString("es-CL")}</span>
                  </div>
                  <div className="d-flex flex-wrap gap-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="d-flex align-items-center gap-2 small">
                        <img
                          src={item.img_url}
                          alt={item.titulo}
                          className="object-fit-cover"
                          style={{ width: "42px", height: "42px", borderRadius: "6px" }}
                        />
                        <span>
                          {item.titulo} <strong>x{item.quantity || 1}</strong>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};