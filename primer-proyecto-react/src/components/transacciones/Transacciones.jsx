import React, { useState } from "react";
import axios from "axios";
import "./Transacciones.css";

function Transacciones() {
  const [tipo, setTipo] = useState("deposito");
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [monto, setMonto] = useState("");

  const handleTransaccion = async (e) => {
    e.preventDefault();
    try {
      const url = `http://localhost:3000/api/transacciones/${tipo}`;
      const body = { origen, destino, monto };
      await axios.post(url, body);
      alert("Transacción realizada correctamente");
    } catch (error) {
      alert("Error en la transacción: " + error.response?.data?.message);
    }
  };

  return (
    <div className="transacciones-container">
      <h2>Transacciones</h2>
      <form onSubmit={handleTransaccion}>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="deposito">Depósito</option>
          <option value="retiro">Retiro</option>
          <option value="transferencia">Transferencia</option>
        </select>

        {tipo !== "deposito" && (
          <input
            placeholder="Cuenta origen"
            value={origen}
            onChange={(e) => setOrigen(e.target.value)}
          />
        )}
        {tipo !== "retiro" && (
          <input
            placeholder="Cuenta destino"
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
          />
        )}
        <input
          type="number"
          placeholder="Monto"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          required
        />
        <button type="submit">Ejecutar</button>
      </form>
    </div>
  );
}

export default Transacciones;

