// src/components/BuscadorAutos.jsx
import { useState } from "react";
import axios from "axios";
import { API_URL } from "../api/axios";
import ReservaCard from "./ReservaCard";
import "../styles/BuscadorAutos.css";

function hoyISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function BuscadorAutos() {
  const [ubicacion, setUbicacion] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const [autos, setAutos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [buscado, setBuscado] = useState(false);  

  const handleBuscar = async (e) => {
    e.preventDefault();
    setError("");

    const hoy = hoyISO();

     
    if (fechaInicio < hoy) return setError("La fecha de inicio no puede ser anterior a hoy.");
    if (fechaFin < hoy) return setError("La fecha de fin no puede ser anterior a hoy.");
    if (fechaFin < fechaInicio) return setError("La fecha fin no puede ser menor que la fecha inicio.");

    try {
      setLoading(true);
      setBuscado(true);

      const { data } = await axios.get(`${API_URL}/autos`, {
        params: { ubicacion, fechaInicio, fechaFin },
      });

      setAutos(Array.isArray(data) ? data : []);
    } catch (err) {
      setAutos([]);
      setError(err?.response?.data?.error || "Error al buscar autos.");
    } finally {
      setLoading(false);
    }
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
            min={hoyISO()}
            onChange={(e) => {
              setFechaInicio(e.target.value);
              // si la fecha fin queda antes, la reseteamos para evitar complicaciones
              if (fechaFin && e.target.value && fechaFin < e.target.value) setFechaFin("");
            }}
            required
          />
        </fieldset>

        <fieldset className="form-group">
          <label htmlFor="fechaFin">Fecha Fin</label>
          <input
            type="date"
            id="fechaFin"
            value={fechaFin}
            min={fechaInicio || hoyISO()}
            onChange={(e) => setFechaFin(e.target.value)}
            required
          />
        </fieldset>

        <button type="submit" disabled={loading}>
          {loading ? "Buscando..." : "Buscar Autos"}
        </button>

        {error && <p className="buscador-error">{error}</p>}
      </form>

       
      {buscado && (
        <section className="resultados-autos">
          {loading ? (
            <p>Cargando...</p>
          ) : autos.length === 0 ? (
            <p>No se encontraron autos para esos filtros.</p>
          ) : (
            autos.map((auto) => (
              <ReservaCard
                key={auto.id}
                id={auto.id}
                marca={auto.marca}
                modelo={auto.modelo}
                ano={auto.ano}
                precio={auto.precio}
                imagen={auto.imagen_url}
                disponible={auto.disponible}
                pasajeros={auto.pasajeros}
                maletas={auto.maletas}
                automatico={auto.automatico}
                combustible={auto.combustible}
              />
            ))
          )}
        </section>
      )}
    </section>
  );
}

