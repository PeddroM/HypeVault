import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MarketplaceProvider } from "./context/MarketplaceContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Galeria } from "./pages/Galeria";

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
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MarketplaceProvider>
  );
}

export default App;
