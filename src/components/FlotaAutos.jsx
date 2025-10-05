import { useEffect, useState } from "react";
import axios from "axios";
import ReservaCard from "./ReservaCard";

export default function FlotaAuto() {
  const [autos, setAutos] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/autos")
      .then(response => {
        console.log("Autos recibidos:", response.data);
        setAutos(response.data);
      })
      .catch(error => {
        console.error("Error al traer autos:", error);
      });
  }, []);

  return (
    <div>
      <h2>Nuestra Flota</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {autos.map(auto => (
          <ReservaCard 
            key={auto.id}
            marca={auto.marca}
            modelo={auto.modelo}
            ano={auto.ano}
            precio={auto.precio}
            imagen={auto.imagen_url}
            disponible={auto.disponible}
          />
        ))}
      </div>
    </div>
  );
}
