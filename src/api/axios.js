import axios from "axios";

// Dirección del backend. En Vercel se configura con la variable REACT_APP_API_URL;
// en tu compu, si no está definida, usa el backend local.
export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,
});

export default api;
