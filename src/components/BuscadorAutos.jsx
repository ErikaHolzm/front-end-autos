// src/components/BuscadorAutos.jsx
import { useState } from "react";
import "../styles/BuscadorAutos.css";

export default function BuscadorAutos() {
  const [ubicacion, setUbicacion] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const handleBuscar = (e) => {
    e.preventDefault();
    console.log("Buscar autos en:", ubicacion, fechaInicio, fechaFin);
    // Aquí después conectaremos con tu API para filtrar autos
  };

  return (
    <section className="buscador-autos">
      <form className="buscador-form" onSubmit={handleBuscar}>
        <fieldset className="form-group">
          <label htmlFor="ubicacion">Ubicación</label>
          <input
            type="text"
            id="ubicacion"
            placeholder="Ciudad o lugar"
            value={ubicacion}
            onChange={(e) => setUbicacion(e.target.value)}
            required
          />
        </fieldset>

        <fieldset className="form-group">
          <label htmlFor="fechaInicio">Fecha Inicio</label>
          <input
            type="date"
            id="fechaInicio"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            required
          />
        </fieldset>

        <fieldset className="form-group">
          <label htmlFor="fechaFin">Fecha Fin</label>
          <input
            type="date"
            id="fechaFin"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            required
          />
        </fieldset>

        <button type="submit">Buscar Autos</button>
      </form>
    </section>
  );
}

