import "./cuentas.css";

function Cuentas() {
  const cuentas = [
    { tipo: "Ahorros", numero: "123456789", saldo: 1500000 },
    { tipo: "Corriente", numero: "987654321", saldo: 350000 },
  ];

  return (
    <div className="cuentas-container">
      <h1>Mis Cuentas</h1>
      <table>
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Número</th>
            <th>Saldo</th>
          </tr>
        </thead>
        <tbody>
          {cuentas.map((c, i) => (
            <tr key={i}>
              <td>{c.tipo}</td>
              <td>{c.numero}</td>
              <td>${c.saldo.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Cuentas;

