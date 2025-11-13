import React, { useState } from "react";
import axios from "axios";

function Prestamos() {
  const [monto, setMonto] = useState("");
  const [plazo, setPlazo] = useState("");
  const [cuenta, setCuenta] = useState("");
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const solicitarPrestamo = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/prestamos/solicitar", {
        usuario_id: usuario.id,
        monto,
        plazo,
        cuenta_numero: cuenta,
      });
      alert("Préstamo acreditado a la cuenta");
    } catch {
      alert("Error al solicitar préstamo");
    }
  };

  return (
    <div>
      <h2>Solicitar préstamo</h2>
      <form onSubmit={solicitarPrestamo}>
        <input
          type="text"
          placeholder="Cuenta destino"
          value={cuenta}
          onChange={(e) => setCuenta(e.target.value)}
        />
        <input
          type="number"
          placeholder="Monto"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
        />
        <input
          type="text"
          placeholder="Plazo (ej: 12 meses)"
          value={plazo}
          onChange={(e) => setPlazo(e.target.value)}
        />
        <button type="submit">Solicitar</button>
      </form>
    </div>
  );
}

export default Prestamos;

