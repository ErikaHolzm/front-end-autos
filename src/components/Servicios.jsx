import { Shield, Clock, Award, Headphones, MapPin, CreditCard } from "lucide-react";
import "../styles/Servicios.css";

export default function Servicios() {
  return (
    <section className="servicios" id="servicios-section">
      <h2 className="servicios-titulo">¿Por Qué Elegirnos?</h2>
      <p className="servicios-subtitulo">
        Compromiso con la excelencia en cada aspecto de nuestro servicio de alquiler de autos
      </p>

      <div className="servicios-grid">
        <article className="servicio-card">
          <Shield className="servicio-icono" />
          <h3>Seguro Completo</h3>
          <p>Cobertura total incluida en todos nuestros vehículos para tu tranquilidad.</p>
        </article>

        <article className="servicio-card">
          <Clock className="servicio-icono" />
          <h3>Disponibilidad 24/7</h3>
          <p>Recogida y devolución flexible en cualquier momento del día.</p>
        </article>

        <article className="servicio-card">
          <Award className="servicio-icono" />
          <h3>Vehículos Premium</h3>
          <p>Flota moderna con mantenimiento regular y limpieza profesional.</p>
        </article>

        <article className="servicio-card">
          <Headphones className="servicio-icono" />
          <h3>Soporte Dedicado</h3>
          <p>Asistencia en carretera y atención al cliente siempre disponible.</p>
        </article>

        <article className="servicio-card">
          <MapPin className="servicio-icono" />
          <h3>Múltiples Ubicaciones</h3>
          <p>Oficinas en las principales ciudades y aeropuertos del país.</p>
        </article>

        <article className="servicio-card">
          <CreditCard className="servicio-icono" />
          <h3>Precios Transparentes</h3>
          <p>Sin cargos ocultos, lo que ves es lo que pagas.</p>
        </article>
      </div>
    </section>
  );
}
