import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";
import api from "../api/axios";
import { Helmet } from "react-helmet";
import "../styles/Dashboard.css";
import { formatearFecha } from "../utils/fechas";

export default function Dashboard() {
  const { user, token } = useContext(UserContext);
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  //  Redirige si no hay usuario (logout)
  useEffect(() => {
    if (!user) {
      navigate("/login");
      setReservas([]); // limpiar reservas previas
      return;
    }
  }, [user, navigate]);

  //  Cargar reservas cuando hay usuario
  useEffect(() => {
    const fetchReservas = async () => {
      try {
        const url = "/reservas"; // solo clientes
        const res = await api.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setReservas(res.data);
      } catch (error) {
        console.error("Error al cargar reservas:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user && token) fetchReservas();
  }, [user, token]);

  //  No renderizar si no hay usuario
  if (!user) return null;

  return (
    <div className="dashboard-container">
      <Helmet>
        <title>Dashboard | Alquiler de Autos</title>
      </Helmet>

      <div className="dashboard-card">
        <h1>Bienvenido, {user.nombre}</h1>
        <p><strong>Rol:</strong> {user.rol}</p>

        <h2>Reservas</h2>

        {loading ? (
          <p>Cargando reservas...</p>
        ) : reservas.length === 0 ? (
          <p>No hay reservas disponibles</p>
        ) : (
          <div className="reserva-wrapper">
            {reservas.map((reserva) => (
              <div key={reserva.id_reserva} className="alquiler-card">
                <p><strong>Auto:</strong> {reserva.marca} {reserva.modelo} ({reserva.ano})</p>
                <p><strong>Fechas:</strong> {formatearFecha(reserva.fecha_inicio)} - {formatearFecha(reserva.fecha_fin)}</p>
                <p><strong>Precio por día:</strong> ${reserva.precio}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

