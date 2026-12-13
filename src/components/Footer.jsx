import React from "react";
import "../styles/Footer.css"; // Asegurate que la ruta sea correcta
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h2>
            <span className="logo-icon">AR</span>
            <span className="brand-name">Auto Rent</span>
          </h2>
          <p>Tu socio confiable en alquiler de vehículos premium desde 2010.</p>

          {/* Iconos redes sociales */}
          <div className="footer-socials">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

          

        <nav className="footer-links" aria-label="Enlaces del sitio">
          <h3>Enlaces Rápidos</h3>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/#flota">Nuestra Flota</Link></li>
            <li><Link to="/#servicios">Servicios</Link></li>
            <li><Link to="/#testimonios">Testimonios</Link></li>
            <li><Link to="/#contacto">Contacto</Link></li>
          </ul>
        </nav>

        <address id="contacto" className="footer-contacto">
          <h3>Contacto</h3>
          <p>
            <FaMapMarkerAlt className="contacto-icono" />
            Calle Principal 123, Madrid, España
          </p>
          <p>
            <FaPhoneAlt className="contacto-icono" />
            +34 900 123 456
          </p>
          <p>
            <FaEnvelope className="contacto-icono" />
            <a href="mailto:info@autorent.com">info@autorent.com</a>
         </p>
        </address>
      </div>

      <div className="footer-copy">
        <p>© 2025 Erika Holzmann. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
