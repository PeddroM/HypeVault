import { useState } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { ProductCard } from "../components/ProductCard";

export const Galeria = () => {
  const {
    filteredPosts,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    selectedCondition,
    setSelectedCondition,
    freeShippingOnly,
    setFreeShippingOnly,
  } = useMarketplace();

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 4;

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirst, indexOfLast);

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Galería de publicaciones</h2>

      <div className="row g-4">
        {/* Columna izquierda: Filtros */}
        <div className="col-12 col-md-3">
          <div className="border rounded p-3 bg-white">
            {/* Categorías */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Categorías</label>
              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="">Todas</option>
                <option value="Zapatillas">Zapatillas</option>
                <option value="Ropa">Ropa</option>
                <option value="Accesorios">Accesorios</option>
              </select>
            </div>

            {/* Precio */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Precio</label>
              <input
                type="number"
                className="form-control mb-2"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <input
                type="number"
                className="form-control"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            {/* Estado */}
            <div className="mb-3">
              <label className="form-label fw-semibold d-block">Estado</label>
              <div className="d-grid gap-2">
                <button
                  type="button"
                  className={`btn btn-sm ${
                    selectedCondition === "Nuevo" ? "btn-dark" : "btn-outline-secondary"
                  }`}
                  onClick={() => {
                    setSelectedCondition(selectedCondition === "Nuevo" ? "" : "Nuevo");
                    setCurrentPage(1);
                  }}
                >
                  Nuevo
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${
                    selectedCondition === "Usado" ? "btn-dark" : "btn-outline-secondary"
                  }`}
                  onClick={() => {
                    setSelectedCondition(selectedCondition === "Usado" ? "" : "Usado");
                    setCurrentPage(1);
                  }}
                >
                  Usado
                </button>
              </div>
            </div>

            {/* Envío gratis */}
            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                id="envioGratis"
                checked={freeShippingOnly}
                onChange={(e) => {
                  setFreeShippingOnly(e.target.checked);
                  setCurrentPage(1);
                }}
              />
              <label className="form-check-label fw-semibold" htmlFor="envioGratis">
                Envío gratis
              </label>
            </div>
          </div>
        </div>

        {/* Columna derecha: Productos y Paginación */}
        <div className="col-12 col-md-9">
          <div className="row row-cols-1 row-cols-sm-2 g-4">
            {currentPosts.map((post) => (
              <div className="col" key={post.id}>
                <ProductCard post={post} />
              </div>
            ))}
          </div>

          {/* Paginación << 1 2 3 4 >> */}
          <div className="d-flex justify-content-center align-items-center gap-2 mt-4">
            <button
              className="btn btn-sm btn-outline-secondary"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              &laquo;
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                className={`btn btn-sm ${
                  currentPage === num ? "btn-dark" : "btn-outline-secondary"
                }`}
                onClick={() => setCurrentPage(num)}
              >
                {num}
              </button>
            ))}

            <button
              className="btn btn-sm btn-outline-secondary"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              &raquo;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
