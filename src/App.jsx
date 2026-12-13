import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MarketplaceProvider } from "./context/MarketplaceContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Galeria } from "./pages/Galeria";
import { ProductDetail } from "./pages/ProductDetail";
import { CreatePost } from "./pages/CreatePost";
import { MyPosts } from "./pages/MyPosts";
import { Favorites } from "./pages/Favorites";
import { CartPurchases } from "./pages/CartPurchases";

function App() {
  return (
    <MarketplaceProvider>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Navigate to="/galeria" replace />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/producto/:id" element={<ProductDetail />} />
              <Route path="/crear-publicacion" element={<CreatePost />} />
              <Route path="/mis-publicaciones" element={<MyPosts />} />
              <Route path="/favoritos" element={<Favorites />} />
              <Route path="/carrito" element={<CartPurchases />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MarketplaceProvider>
  );
}

export default App;
