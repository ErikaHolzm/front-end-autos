import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { Helmet } from "react-helmet";

export default function Dashboard() {
  const { user, logout } = useContext(UserContext);

  return (
    <div className="dashboard-container">
      <Helmet>
        <title>Dashboard | Alquiler de Autos</title>
        <meta
          name="description"
          content="Panel de usuario para ver tus reservas y administrar tu cuenta"
        />
      </Helmet>

      <h1>Bienvenido {user?.nombre || "Usuario"}</h1>
      <p>Esta es tu pantalla principal después de iniciar sesión.</p>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}
