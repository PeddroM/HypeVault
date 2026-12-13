import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("hypevault_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("hypevault_users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("hypevault_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("hypevault_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("hypevault_users", JSON.stringify(users));
  }, [users]);

  /* Register */
  const register = (newUserData) => {
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === newUserData.email.toLowerCase(),
    );

    if (emailExists) {
      return { ok: false, message: "Ese correo ya está registrado." };
    }

    const createdUser = {
      id: Date.now(),
      nombre: newUserData.nombre || "",
      apellido: newUserData.apellido || "",
      fecha_nacimiento: newUserData.fecha_nacimiento || "",
      genero: newUserData.genero || "",
      email: newUserData.email.trim(),
      password: newUserData.password,
      telefono: newUserData.telefono || "",
      direccion: newUserData.direccion || "",
      foto_perfil: newUserData.foto_perfil || "",
    };

    setUsers((prev) => [...prev, createdUser]);
    setUser(createdUser);
    return { ok: true, message: "Cuenta creada con éxito." };
  };

  /* Login */
  const login = (email, password) => {
    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );

    if (!foundUser) {
      return { ok: false, message: "Correo o contraseña incorrectos." };
    }

    setUser(foundUser);
    return { ok: true, message: "Sesión iniciada." };
  };

  /* Logout y UpdateProfilr */
  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updatedData) => {
    if (!user) return { ok: false, message: "No hay usuario activo." };

    const updatedUser = {
      ...user,
      ...updatedData,
    };

    setUser(updatedUser);
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)),
    );

    return { ok: true, message: "Perfil actualizado." };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
