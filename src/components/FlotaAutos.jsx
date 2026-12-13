import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../api/axios";
import ReservaCard from "./ReservaCard";
import "../styles/FlotaAutos.css"; // asegúrate de tener este archivo o el CSS en tu App.css

export default function FlotaAuto() {
  const [autos, setAutos] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/autos`)
      .then(response => {
        console.log("Autos recibidos:", response.data);
        setAutos(response.data);
      })
      .catch(error => {
        console.error("Error al traer autos:", error);
      });
  }, []);

  return (
    <section className="flota-section" aria-labelledby="titulo-flota">
      <h2 id="titulo-flota">Nuestra Flota Premium</h2>
      <p id="parrafo-flota">Vehículos modernos y bien mantenidos para cada necesidad y presupuesto</p>
      <div className="flota-container">
        {autos.map(auto => (
          <ReservaCard 
            key={auto.id}
            id={auto.id}
            marca={auto.marca}
            modelo={auto.modelo}
            ano={auto.ano}
            precio={auto.precio}
            imagen={auto.imagen_url}
            disponible={auto.disponible}
            pasajeros={5}
            maletas={3}
            automatico={true}
            combustible="Híbrido"
          />
        ))}
      </div>
    </section>
  );
}
