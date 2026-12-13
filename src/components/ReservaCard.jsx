import "../styles/ReservaCard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserFriends, faSuitcaseRolling, faGear, faGasPump } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

// "15000.00" -> "15.000"
const formatearPrecio = (precio) => Number(precio).toLocaleString("es-UY", { maximumFractionDigits: 0 });

// La base todavía no guarda pasajeros, maletas, transmisión ni combustible: si no llegan, se usan
// los mismos valores que muestra la sección de la flota (antes el buscador mostraba "pasajeros" sin número).
export default function ReservaCard({
  id, marca, modelo, ano, precio, imagen, disponible,
  pasajeros = 5, maletas = 3, automatico = true, combustible = "Híbrido",
}) {
  const estaDisponible = disponible !== 0;

  return (
    <article className="reserva-card">
      <div className="reserva-card__imagen">
        {imagen && imagen.trim() !== "" ? (
          <img src={imagen} alt={`Auto ${marca} ${modelo}`} loading="lazy" />
        ) : (
          <span className="reserva-card__sin-foto">Sin foto</span>
        )}
        {/* Es una etiqueta, no un botón: solo informa el estado del auto */}
        <span className={`reserva-card__estado ${estaDisponible ? "is-disponible" : "is-no-disponible"}`}>
          {estaDisponible ? "Disponible" : "No disponible"}
        </span>
      </div>

      <div className="reserva-card__cuerpo">
        <header className="reserva-card__encabezado">
          <h3>{marca} {modelo}</h3>
          <time className="reserva-card__ano" dateTime={String(ano)}>{ano}</time>
        </header>

        <ul className="caracteristicas">
          <li className="caracteristica">
            <FontAwesomeIcon icon={faUserFriends} title="Pasajeros" />
            <span>{pasajeros} pasajeros</span>
          </li>
          <li className="caracteristica">
            <FontAwesomeIcon icon={faSuitcaseRolling} title="Maletas" />
            <span>{maletas} maletas</span>
          </li>
          <li className="caracteristica">
            <FontAwesomeIcon icon={faGear} title="Transmisión" />
            <span>{automatico ? "Automático" : "Manual"}</span>
          </li>
          <li className="caracteristica">
            <FontAwesomeIcon icon={faGasPump} title="Combustible" />
            <span>{combustible}</span>
          </li>
        </ul>

        <footer className="reserva-card__pie">
          <p className="reserva-card__precio">
            <strong>${formatearPrecio(precio)}</strong> <span>/ día</span>
          </p>
          <Link to={`/auto/${id}`} className="reserva-card__boton">
            Ver detalle
          </Link>
        </footer>
      </div>
    </article>
  );
}
