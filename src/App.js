import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./components/Dashboard";
import AutoDetalle from "./components/AutoDetalle";
import Checkout from "./pages/Checkout";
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
        <Route path="/auto/:id" element={<AutoDetalle />} />
        <Route path="/checkout/:id" element={<Checkout />} /> 
      </Routes>
      <Footer />
    </>
  );
}

export default App;

