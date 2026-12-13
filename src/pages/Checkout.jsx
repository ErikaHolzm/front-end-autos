import React, { useState, useContext, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../api/axios";
import { UserContext } from "../contexts/UserContext";
import "../styles/Checkout.css";

export default function Checkout() {
  const { id } = useParams();
  const { token } = useContext(UserContext);

  const [auto, setAuto] = useState(null);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [metodo, setMetodo] = useState("paypal");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}/autos/${id}`)
      .then((res) => setAuto(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!auto) return setMensaje("No hay auto seleccionado");

    try {
      const res = await axios.post(
        `${API_URL}/reservas`,
        {
          auto_id: auto.id,
          nombre,
          email,
          telefono,
          fecha_inicio: fechaInicio,
          fecha_fin: fechaFin,
          metodo_pago: metodo,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMensaje(res.data.msg);
    } catch (error) {
      console.error(error);
      // Si el servidor explica el motivo ("El auto ya está reservado en esas fechas"), se muestra ese.
      setMensaje(error.response?.data?.error || "Error al procesar la reserva");
    }
  };

  if (!auto) return <p className="cargando">Cargando auto...</p>;

  // Buscar y ver autos no pide cuenta; reservar sí. Se avisa antes de llenar el formulario
  // (antes se llenaba todo y al final decía "Error al procesar la reserva").
  if (!token) {
    return (
      <div className="checkout-fondo">
        <div className="checkout-login-requerido">
          <h1>Reservar {auto.marca} {auto.modelo}</h1>
          <p>Para reservar necesitas iniciar sesión. Si todavía no tienes cuenta, puedes crearla en un minuto.</p>
          <Link to="/login" state={{ from: `/checkout/${id}` }} className="btn-reservar2">
            Iniciar sesión o registrarme
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-fondo">
      <div className="checkout-container">
        <h1>Reservar {auto.marca} {auto.modelo}</h1>

        {/* 🔹 Resumen del auto */}
        <div className="auto-resumen">
          <img src={auto.imagen_url} alt={`${auto.marca} ${auto.modelo}`} className="auto-imagen" />
          <p><strong>Año:</strong> {auto.ano}</p>
          <p><strong>Precio por día:</strong> ${auto.precio}</p>
        </div>

        {/* 🔹 Formulario */}
        <form onSubmit={handleSubmit}>
          <label htmlFor="nombre">Nombre completo</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="telefono">Teléfono</label>
          <input
            type="tel"
            id="telefono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            required
          />

          <label>Fecha de inicio</label>
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            required
          />

          <label>Fecha de fin</label>
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            required
          />

          <label>Método de pago</label>
          <select value={metodo} onChange={(e) => setMetodo(e.target.value)}>
            <option value="paypal">PayPal</option>
            <option value="tarjeta">Tarjeta de crédito</option>
          </select>

          <button type="submit" className="btn-checkout">Simular pago</button>
        </form>

        {mensaje && <p className="checkout-mensaje">{mensaje}</p>}
      </div>
    </div>
  );
}



