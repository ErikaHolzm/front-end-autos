import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollManager from "./components/ScrollManager";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./components/Dashboard";
import AutoDetalle from "./components/AutoDetalle";
import Checkout from "./pages/Checkout";
import AdminPage from "./pages/AdminPage";
import { useUser } from "./contexts/UserContext";

function App() {
  const { user } = useUser();

  return (
    <>
      <ScrollManager />
      <Navbar />

      <Routes>
        {/* 🏠 Página principal */}
        <Route path="/" element={<HomePage />} />

        {/* 🔐 Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* 👤 Dashboard del cliente */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* 🧑‍💼 Panel del administrador */}
        <Route path="/admin" element={<AdminPage />} />

        {/* 🚗 Detalle del auto */}
        <Route path="/auto/:id" element={<AutoDetalle />} />

        {/* 💳 Checkout */}
        <Route path="/checkout/:id" element={<Checkout />} />

        {/* 🚫 Redirección segura */}
        <Route
          path="*"
          element={
            user ? (
              user.rol === "admin" ? (
                <Navigate to="/admin" />
              ) : (
                <Navigate to="/dashboard" />
              )
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;

