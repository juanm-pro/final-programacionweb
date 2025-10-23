import { useNavigate, useLocation } from "react-router-dom";
import "./inicio.css";

function Inicio() {
  const navigate = useNavigate();
  const location = useLocation();
  const nombre = location.state || "Usuario";

  return (
    <div className="inicio-container">
      <h1>Bienvenido, {nombre}</h1>
      <div className="menu">
        <button onClick={() => navigate("/cuentas")}>Ver Cuentas</button>
        <button onClick={() => navigate("/transacciones")}>Transacciones</button>
        <button onClick={() => navigate("/prestamos")}>Préstamos</button>
        <button onClick={() => navigate("/reportes")}>Reportes</button>
      </div>
    </div>
  );
}

export default Inicio;
