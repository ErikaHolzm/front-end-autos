import fotoFondo from "../assets/photo-1616549972169-0a0d961c9905.avif";
import BuscadorAutos from "../components/BuscadorAutos";
import "../styles/HomePage.css";
import { Helmet } from "react-helmet";
import FlotaAutos from "../components/FlotaAutos";
import Servicios from "../components/Servicios";
import Testimonios from "../components/Testimonios";

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Alquiler de Autos | Home</title>
        <meta
          name="description"
          content="Alquila autos premium con servicio profesional y confiable. Encuentra el vehículo perfecto para tu próxima aventura."
        />
      </Helmet>

      {/* Banner principal */}
      <section
        id="inicio"
        className="home-banner"
        style={{ backgroundImage: `url(${fotoFondo})` }}
      >
        <div className="home-content">
          <div className="home-text">
            <h1>Tu Viaje Comienza Aquí</h1>
            <p>
              Alquiler de autos premium con servicio profesional y confiable.
              Encuentra el vehículo perfecto para tu próxima aventura.
            </p>
          </div>

          <div className="home-buscador">
            <BuscadorAutos />
          </div>
        </div>
      </section>
      
      {/* Secciones futuras */}
      <section id="flota" className="placeholder-section">
        <FlotaAutos />
      </section>

      <section id="servicios" className="placeholder-section">
        <Servicios />
      </section>

      <section id="testimonios" className="placeholder-section">
        <Testimonios />
      </section>

      <section id="reservas" className="reservas-section">
        <div className="reservas-content">
          <h1>¿Listo Para Tu Próxima Aventura?</h1>
          <p>
            Reserva ahora y obtén un <strong>15% de descuento</strong> en tu primer alquiler. 
            Oferta válida para <strong>nuevos clientes</strong>.
          </p>
          <div className="reservas-buttons">
            <a href="#flota" className="btn-reservar">Reservar Ahora</a>
            <a href="/ofertas" className="btn-ofertas">Ver Ofertas Especiales</a>
          </div>
        </div>
      </section>
    </>
  );
}
