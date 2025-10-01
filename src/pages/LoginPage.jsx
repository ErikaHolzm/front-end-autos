import { useContext, useState } from "react";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";

export default function Login() {
  const { setUser, setToken } = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        contrasena: password
      });

      setUser(res.data.usuario); // guardamos usuario globalmente
      setToken(res.data.token);  // guardamos el JWT globalmente

      alert("Login exitoso");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.error || "Error en login");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
}
