import "../styles/ReservaCard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserFriends, faSuitcaseRolling, faGear, faGasPump } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";


export default function ReservaCard({ id, marca, modelo, ano, precio, imagen, disponible, pasajeros, maletas, automatico, combustible }) {
  const imagenDefault = "https://via.placeholder.com/200x120?text=Auto";

  return (
    <article className="reserva-card">
      <img 
        src={imagen && imagen.trim() !== "" ? imagen : imagenDefault} 
        alt={`Auto ${marca} ${modelo}`} 
        loading="lazy" 
      />

      <h3>{marca} {modelo}</h3>
      <p>Año: <time dateTime={ano}>{ano}</time></p>
      <p>Precio: <span>${precio}</span></p>

      {/* Características 2x2 */}
      <ul className="caracteristicas">
        <li className="caracteristica">
          <FontAwesomeIcon icon={faUserFriends} title="Pasajeros" color="#555"/>
          <span>{pasajeros} pasajeros</span>
        </li>
        <li className="caracteristica">
          <FontAwesomeIcon icon={faSuitcaseRolling} title="Maletas" color="#555"/>
          <span>{maletas} maletas</span>
        </li>
        <li className="caracteristica">
          <FontAwesomeIcon icon={faGear} title="Transmisión" color="#555"/>
          <span>{automatico ? "Automático" : "Manual"}</span>
        </li>
        <li className="caracteristica">
          <FontAwesomeIcon icon={faGasPump} title="Combustible" color="#555"/>
          <span>{combustible}</span>
        </li>
      </ul>

      <button 
        disabled={disponible === 0}
        aria-disabled={disponible === 0}
      >
        {disponible === 0 ? "No disponible" : "Disponible"}
      </button>

        {/* Botón para ir a detalle */}
      <Link to={`/auto/${id}`}>
        <button>Ver Detalle</button>
      </Link>
    </article>
  );
}


