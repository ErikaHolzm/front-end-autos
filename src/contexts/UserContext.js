import { createContext, useState } from "react";

// Creamos el contexto
export const UserContext = createContext();

// Provider para envolver la app
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // aquí guardaremos los datos del usuario logueado
  const [token, setToken] = useState(null); // guardamos el token JWT

  return (
    <UserContext.Provider value={{ user, setUser, token, setToken }}>
      {children}
    </UserContext.Provider>
  );
};
