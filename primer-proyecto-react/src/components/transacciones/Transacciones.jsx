import { useState } from "react";
import "./transacciones.css";

function Transacciones() {
  const [tipo, setTipo] = useState("Depósito");
  const [monto, setMonto] = useState("");

  const realizarTransaccion = () => {
    if (monto <= 0) {
      alert("Ingresa un monto válido");
      return;
    }
    alert(`Transacción realizada: ${tipo} por $${monto}`);
    setMonto("");
  };

  return (
    <div className="transacciones-container">
      <h1>Transacciones</h1>
      <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option>Depósito</option>
        <option>Retiro</option>
        <option>Transferencia</option>
      </select>
      <input
        type="number"
        placeholder="Monto"
        value={monto}
        onChange={(e) => setMonto(e.target.value)}
      />
      <button onClick={realizarTransaccion}>Realizar</button>
    </div>
  );
}

export default Transacciones;
