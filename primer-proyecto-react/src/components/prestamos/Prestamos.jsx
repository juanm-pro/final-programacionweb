import { useState } from "react";
import "./prestamos.css";

function Prestamos() {
  const [monto, setMonto] = useState("");
  const [plazo, setPlazo] = useState("");
  const [solicitud, setSolicitud] = useState(null);

  const solicitarPrestamo = () => {
    if (!monto || !plazo) {
      alert("Completa todos los campos");
      return;
    }
    setSolicitud({
      monto,
      plazo,
      estado: "Pendiente de aprobación",
      fecha: new Date().toLocaleDateString(),
    });
  };

  return (
    <div className="prestamos-container">
      <h1>Solicitud de Préstamos</h1>
      <input
        type="number"
        placeholder="Monto"
        value={monto}
        onChange={(e) => setMonto(e.target.value)}
      />
      <input
        type="text"
        placeholder="Plazo en meses"
        value={plazo}
        onChange={(e) => setPlazo(e.target.value)}
      />
      <button onClick={solicitarPrestamo}>Solicitar</button>

      {solicitud && (
        <div className="resultado">
          <h3>Solicitud enviada</h3>
          <p>Monto: ${solicitud.monto}</p>
          <p>Plazo: {solicitud.plazo} meses</p>
          <p>Estado: {solicitud.estado}</p>
          <p>Fecha: {solicitud.fecha}</p>
        </div>
      )}
    </div>
  );
}

export default Prestamos;
