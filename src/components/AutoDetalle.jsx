import React from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../api/axios";
import "../styles/AutoDetalle.css";

export default function AutoDetalle() {
  const { id } = useParams();
  const [auto, setAuto] = React.useState(null);

  React.useEffect(() => {
    axios
      .get(`${API_URL}/autos/${id}`)
      .then((res) => setAuto(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!auto) return <p className="cargando">Cargando auto...</p>;

  return (
    <div className="detalle-fondo">
      <div className="auto-detalle-card">
        <h1>{auto.marca} {auto.modelo}</h1>
        <img src={auto.imagen_url} alt={`${auto.marca} ${auto.modelo}`} />
        <p><strong>Año:</strong> {auto.ano}</p>
        <p><strong>Precio:</strong> ${auto.precio}/día</p>
        <p className="descripcion">{auto.descripcion}</p>

        <Link to={`/checkout/${auto.id}`} className="btn-reservar2">
          Reservar Ahora
        </Link>
      </div>
    </div>
  );
}


