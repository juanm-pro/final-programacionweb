import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Reportes.css";

function Reportes() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const [reportes, setReportes] = useState(null);

  useEffect(() => {
    const obtenerReportes = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/reportes/${usuario.id}`
        );
        setReportes(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    obtenerReportes();
  }, []);

  return (
    <div className="reportes-container">
      <h2>Reportes Financieros</h2>

      {!reportes ? (
        <p>Cargando...</p>
      ) : (
        <div className="reportes-info">
          <p><strong>Ingresos Totales:</strong> ${reportes.ingresos}</p>
          <p><strong>Egresos Totales:</strong> ${reportes.egresos}</p>
          <p><strong>Deudas Pendientes:</strong> ${reportes.deudas}</p>
        </div>
      )}
    </div>
  );
}

export default Reportes;


