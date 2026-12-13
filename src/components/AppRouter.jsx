import {Routes, Route, Navigate} from "react-router-dom";
import {Galeria} from "../pages/Galeria";
import {ProtectedRoute} from "../components/ProtectedRoute";
import { Home } from "../pages/Home";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { Perfil } from "../pages/Perfil";
import { CrearPublicacion } from "../pages/CrearPublicacion";
import { ProductDetail } from "../pages/ProductDetail";
import { MyPosts } from "../pages/MyPosts";
import { Favorites } from "../pages/Favorites";
import { CartPurchases } from "../pages/CartPurchases";


export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/galeria" element={<Galeria />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/producto/:id" element={<ProductDetail />} />
      <Route path="/carrito" element={<CartPurchases />} />
      <Route path="/favoritos" element={<Favorites />} />
      

      <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <Perfil />
          </ProtectedRoute>
        }
      />

      <Route
        path="/crear-publicacion"
        element={
          <ProtectedRoute>
            <CrearPublicacion />
          </ProtectedRoute>
        }
      />

      <Route
        path="/mis-publicaciones"
        element={
          <ProtectedRoute>
            <MyPosts />
          </ProtectedRoute>
        }
      />

      {/* <Route
        path="/favoritos"
        element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        }
      /> */}

      {/* <Route
        path="/carrito"
        element={
          <ProtectedRoute>
            <CartPurchases />
          </ProtectedRoute>
        }
      /> */}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
