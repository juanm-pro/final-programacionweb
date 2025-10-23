import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const [nombre, setNombre] = useState("");
  const navigate = useNavigate();

  const validarUsuario = () => {
    if (nombre.trim() === "") {
      alert("Por favor ingresa un nombre de usuario");
      return;
    }
    navigate("/inicio", { state: nombre });
  };

  return (
    <div className="login-container">
      <h1>Banco Estebanquito</h1>
      <div className="login-card">
        <input
          type="text"
          placeholder="Ingresa tu nombre de usuario"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button onClick={validarUsuario}>Iniciar Sesión</button>
      </div>
    </div>
  );
}

export default Login;

