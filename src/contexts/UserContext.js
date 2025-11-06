import { createContext, useState, useContext } from "react";

// 1️⃣ Creamos el contexto
export const UserContext = createContext();

// 2️⃣ Provider que envuelve la app
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // ✅ Nueva función login
  const login = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", tokenData);
  };

  // 3️⃣ Función logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <UserContext.Provider
      value={{ user, setUser, token, setToken, login, logout }}
    >
      {children}
    </UserContext.Provider>
  );
};

// 4️⃣ Hook personalizado
export const useUser = () => useContext(UserContext);



