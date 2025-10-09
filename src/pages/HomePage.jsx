import fotoFondo from "../assets/photo-1616549972169-0a0d961c9905.avif";
import BuscadorAutos from "../components/BuscadorAutos";
import "../styles/HomePage.css";
import { Helmet } from "react-helmet";
import FlotaAutos from "../components/FlotaAutos";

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
        <h2>Servicios</h2>
      </section>

      <section id="testimonios" className="placeholder-section">
        <h2>Testimonios</h2>
      </section>

      <section id="contacto" className="placeholder-section">
        <h2>Contacto</h2>
      </section>
    </>
  );
}
