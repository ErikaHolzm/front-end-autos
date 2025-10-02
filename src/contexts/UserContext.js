// src/contexts/UserContext.js
import { createContext, useState, useContext } from "react";

// 1️⃣ Creamos el contexto
export const UserContext = createContext();

// 2️⃣ Provider que envuelve la app
export const UserProvider = ({ children }) => {
  // Inicializamos estado desde localStorage
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // 3️⃣ Función logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <UserContext.Provider value={{ user, setUser, token, setToken, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// 4️⃣ Hook personalizado para usar contexto más fácil
export const useUser = () => useContext(UserContext);

