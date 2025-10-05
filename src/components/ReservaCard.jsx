import "../styles/ReservaCard.css";

export default function ReservaCard({ marca, modelo, ano, precio, imagen, disponible }) {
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
      <button 
        disabled={disponible === 0}
        aria-disabled={disponible === 0}
      >
        {disponible === 0 ? "No disponible" : "Disponible"}
      </button>
    </article>
  );
}

