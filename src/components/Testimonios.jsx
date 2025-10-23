import React from "react";
import { Star } from "lucide-react";
import "../styles/Testimonios.css";

const testimoniosData = [
  {
    nombre: "Juan Pérez",
    rol: "Cliente satisfecho",
    texto: "Excelente servicio, coches limpios y atención rápida. ¡Recomendados!",
    foto: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    nombre: "María López",
    rol: "Cliente frecuente",
    texto: "Muy buena experiencia. La recogida y devolución fueron muy fáciles.",
    foto: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    nombre: "Carlos Gómez",
    rol: "Cliente VIP",
    texto: "Flota moderna y precios transparentes. Me encantó la atención.",
    foto: "https://randomuser.me/api/portraits/men/56.jpg",
  },
];

export default function Testimonios() {
  return (
    <section className="testimonios" id="testimonios-section">
      <h2 className="testimonios-titulo">Lo que dicen nuestros clientes</h2>
      <p className="testimonios-subtitulo">
        La satisfacción de nuestros clientes es nuestra prioridad. Aquí algunos comentarios reales.
      </p>

      <div className="testimonios-grid">
        {testimoniosData.map((t, i) => (
          <article className="testimonio-card" key={i}>
            <img src={t.foto} alt={t.nombre} className="testimonio-foto" />
            <div className="testimonio-estrellas">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className="estrella"
                  color="#2563eb"
                  size={20}
                  fill="#2563eb"  
                />
              ))}
            </div>
            <p className="testimonio-texto">{t.texto}</p>
            <h3 className="testimonio-nombre">{t.nombre}</h3>
            <span className="testimonio-rol">{t.rol}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

