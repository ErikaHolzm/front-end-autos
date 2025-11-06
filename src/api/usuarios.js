import api from "./axios";

export const loginUsuario = (email, contrasena) =>
  api.post("/login", { email, contrasena });

export const registerUsuario = (nombre, email, contrasena) =>
  api.post("/usuarios", { nombre, email, contrasena });
