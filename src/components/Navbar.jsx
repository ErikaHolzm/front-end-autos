import { Link } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import "../styles/Navbar.css";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* IZQUIERDA */}
        <div className="navbar-left">
          <Link to="/" className="logo-text">AR</Link>
          <span className="brand-name">Auto Rent</span>
        </div>

        {/* BOTÓN HAMBURGUESA */}
        <button
          className={`menu-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* CENTRO */}
        <nav className={`navbar-center ${menuOpen ? "show" : ""}`}>
          <a href="/" className="nav-link" onClick={() => setMenuOpen(false)}>Inicio</a>
          <a href="#flota" className="nav-link" onClick={() => setMenuOpen(false)}>Nuestra Flota</a>
          <a href="#servicios" className="nav-link" onClick={() => setMenuOpen(false)}>Servicios</a>
          <a href="#testimonios" className="nav-link" onClick={() => setMenuOpen(false)}>Testimonios</a>
          <a href="#contacto" className="nav-link" onClick={() => setMenuOpen(false)}>Contacto</a>

          {!user && (
            <Link to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>Login</Link>
          )}

          {user && (
            <>
              <Link to="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>Dashboard</Link>
            </>
          )}

          {/* SOLO visible en móviles */}
          <div className="navbar-mobile-extra">
            <span className="phone">📞 +598 123 456 789</span>
            {user && (
              <button
                onClick={() => { logout(); setMenuOpen(false); }}
                className="btn-logout"
              >
                Cerrar sesión
              </button>
            )}
          </div>
        </nav>

        {/* DERECHA - solo visible en desktop */}
        <div className="navbar-right">
          <span className="phone">📞 +598 123 456 789</span>
          {user && (
            <button
              onClick={logout}
              className="btn-logout"
            >
              Cerrar sesión
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
