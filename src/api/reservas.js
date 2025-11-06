// src/api/reservas.js
import axios from "axios";

// 🔹 Obtener todas las reservas (para el admin)
export const obtenerReservas = async (token) => {
  try {
    const res = await axios.get("http://localhost:3000/api/reservas", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error al obtener las reservas:", error);
    throw error;
  }
};

