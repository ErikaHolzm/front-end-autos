import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // ajustá si tu backend corre en otro puerto
});

export default api;
