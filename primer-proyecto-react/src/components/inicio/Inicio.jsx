import React from "react";
import { useNavigate } from "react-router-dom";
import "./Inicio.css";

function Inicio() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  return (
    <div className="inicio-container">
      <h1>Bienvenido, {usuario?.nombre}</h1>
      <div className="menu">
        <button onClick={() => navigate("/cuentas")}>Ver cuentas</button>
        <button onClick={() => navigate("/transacciones")}>Transacciones</button>
        <button onClick={() => navigate("/prestamos")}>Solicitar préstamo</button>
        <button onClick={() => navigate("/reportes")}>Ver reportes</button>
        <button
          style={{ background: "red" }}
          onClick={() => {
            localStorage.removeItem("usuario");
            navigate("/");
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}

export default Inicio;

