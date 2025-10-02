import { useState } from "react";
import { useUser } from "../../contexts/UserContext";
import { loginUsuario } from "../../api/usuarios";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function LoginForm() {
  const { setUser, setToken } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUsuario(email, password);
      setUser(res.data.usuario);
      setToken(res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.usuario));
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.error || "Error en login");
    }
  };

  return (
    <>
      <Helmet>
        <title>Login | Alquiler de Autos</title>
        <meta
          name="description"
          content="Inicia sesión para gestionar tus reservas de autos y acceder a tu panel de usuario."
        />
      </Helmet>

      <form onSubmit={handleSubmit}>
        <h2>Iniciar sesión</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </>
  );
}
