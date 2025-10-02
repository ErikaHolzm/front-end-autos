import api from "./axios";

export const loginUsuario = (email, contrasena) =>
  api.post("/login", { email, contrasena });
