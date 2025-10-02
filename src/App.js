import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./components/Dashboard";
import { useUser } from "./contexts/UserContext";

function App() {
  const { user } = useUser();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        {user && <Route path="/dashboard" element={<Dashboard />} />}
        <Route path="/nuestraFlota" element={<LoginPage />} />
        <Route path="/servicios" element={<LoginPage />} />
        <Route path="/testimonios" element={<LoginPage />} />
        <Route path="/contacto" element={<LoginPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;

