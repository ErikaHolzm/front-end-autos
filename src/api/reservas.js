// src/api/reservas.js
import api from "./axios";

// 🔹 Obtener todas las reservas (para el admin)
export const obtenerReservas = async (token) => {
  try {
    const res = await api.get("/reservas/admin", {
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

