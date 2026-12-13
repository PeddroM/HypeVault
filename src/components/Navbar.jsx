import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart } from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext";
import { useAuth } from "../context/AuthContext";
import sneakerLogo from "../assets/img/sneaker-logo.png";

export const Navbar = () => {
  const { searchTerm, setSearchTerm, cart } = useMarketplace();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/galeria");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
      <div className="container-fluid px-4">
        <Link
          className="navbar-brand fw-bold d-flex align-items-center gap-2 me-3"
          to="/"
        >
          <img
            src={sneakerLogo}
            alt="HypeVault"
            height="40"
            className="d-inline-block"
            style={{ objectFit: "contain" }}
          />
          <span>HypeVault</span>
        </Link>

        <form className="d-flex flex-grow-1 me-3" onSubmit={handleSearch}>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-outline-secondary" type="submit">
              <Search size={18} />
            </button>
          </div>
        </form>

        <div className="d-flex align-items-center gap-3">
          {!user ? (
            <>
              <Link to="/login" className="text-decoration-none text-dark">
                Ingresar
              </Link>
              <Link to="/register" className="text-decoration-none text-dark">
                Registrar
              </Link>
            </>
          ) : (
            <>
              <Link to="/perfil" className="text-decoration-none text-dark">
                Mi cuenta
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="btn btn-link text-decoration-none text-dark p-0"
              >
                Cerrar sesión
              </button>
            </>
          )}

          <Link to="/carrito" className="text-dark position-relative">
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="badge bg-dark rounded-pill ms-1">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};
