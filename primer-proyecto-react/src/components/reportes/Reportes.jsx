import "./reportes.css";

function Reportes() {
  const reportes = {
    ingresos: 2500000,
    egresos: 1300000,
    deudas: 500000,
  };

  return (
    <div className="reportes-container">
      <h1>Reportes Financieros</h1>
      <div className="reporte-card">
        <p><strong>Ingresos:</strong> ${reportes.ingresos.toLocaleString()}</p>
        <p><strong>Egresos:</strong> ${reportes.egresos.toLocaleString()}</p>
        <p><strong>Deudas:</strong> ${reportes.deudas.toLocaleString()}</p>
      </div>
    </div>
  );
}

export default Reportes;
