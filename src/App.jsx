import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { MarketplaceProvider } from "./context/MarketplaceContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AppRouter } from "./components/AppRouter";

function App() {
  return (
    <AuthProvider>
      <MarketplaceProvider>
        <BrowserRouter>
          <div className="d-flex flex-column min-vh-100">
            <Navbar />
            <main className="flex-grow-1">
              <AppRouter />
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </MarketplaceProvider>
    </AuthProvider>
  );
}

export default App;
