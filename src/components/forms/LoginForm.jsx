import "./../../styles/LoginForm.css";
import { useState } from "react";
import { useUser } from "../../contexts/UserContext";
import { loginUsuario, registerUsuario } from "../../api/usuarios";
import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function LoginForm() {
  const { login } = useUser(); // ✅ usamos la función login del contexto
  const [isRegister, setIsRegister] = useState(false);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  // Si llegó desde "Reservar" sin sesión, después de entrar vuelve a esa reserva.
  const destino = useLocation().state?.from;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;

      if (isRegister) {
        //  Registro
        res = await registerUsuario(nombre, email, password);
        alert("Usuario registrado correctamente. Ahora puedes iniciar sesión.");
        setIsRegister(false);
        return;
      } else {
        //  Login
        res = await loginUsuario(email, password);
            console.log("Usuario logueado:", res.data.usuario);

        // Usamos la función global del contexto (guarda user y token en localStorage)
        login(res.data.usuario, res.data.token);

        // Redirección según el rol
        if (destino) {
          navigate(destino);
        } else if (res.data.usuario.rol === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }
    } catch (err) {
      alert(err.response?.data?.error || "Error en el proceso");
    }
  };

  return (
    <>
      <Helmet>
        <title>{isRegister ? "Registro" : "Login"} | Alquiler de Autos</title>
        <meta
          name="description"
          content={
            isRegister
              ? "Regístrate para crear tu cuenta y comenzar a reservar autos fácilmente."
              : "Inicia sesión para gestionar tus reservas de autos y acceder a tu panel de usuario."
          }
        />
      </Helmet>

      <div className="login-container">
        <h2>{isRegister ? "Registrarse" : "Iniciar sesión"}</h2>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          )}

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

          <button type="submit">
            {isRegister ? "Registrarse" : "Ingresar"}
          </button>
        </form>

        <p className="toggle-auth">
          {isRegister ? (
            <>
              ¿Ya tienes cuenta?{" "}
              <span
                className="toggle-link"
                onClick={() => setIsRegister(false)}
              >
                Inicia sesión
              </span>
            </>
          ) : (
            <>
              ¿No tienes cuenta aún?{" "}
              <span
                className="toggle-link"
                onClick={() => setIsRegister(true)}
              >
                Regístrate
              </span>
            </>
          )}
        </p>
      </div>
    </>
  );
}

