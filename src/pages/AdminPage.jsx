import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import api from "../api/axios";
import "./../styles/AdminPage.css"; 
import { formatearFecha } from "../utils/fechas";

export default function AdminPage() {
  const { user, token } = useUser();
  const [reservas, setReservas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.rol !== "admin") {
      navigate("/login");
      return;
    }

    const fetchReservas = async () => {
      try {
        const res = await api.get("/reservas/admin", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReservas(res.data);
      } catch (error) {
        console.error("Error al obtener reservas:", error);
      }
    };

    fetchReservas();
  }, [user, token, navigate]);

  return (
  <div className="dashboard-container">
    <div className="dashboard-content">
      <h1>Panel de Administración</h1>
      <p>Bienvenido, {user?.nombre}</p>

      <h2>Reservas registradas</h2>

      {reservas.length === 0 ? (
        <p>No hay reservas disponibles</p>
      ) : (
        <div className="reservas-list">
          {reservas.map((reserva) => (
            <div key={reserva.id_reserva} className="admin-reserva-card">
              <p><strong>Cliente:</strong> {reserva.cliente}</p>
              <p><strong>Auto:</strong> {reserva.marca} {reserva.modelo} ({reserva.ano})</p>
              <p><strong>Fechas:</strong> {formatearFecha(reserva.fecha_inicio)} - {formatearFecha(reserva.fecha_fin)}</p>
              <p><strong>Precio por día:</strong> ${reserva.precio_por_dia}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

}




