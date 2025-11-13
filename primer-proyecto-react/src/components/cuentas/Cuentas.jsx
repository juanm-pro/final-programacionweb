import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Cuentas.css";

function Cuentas() {
  const [cuentas, setCuentas] = useState([]);
  const [tipo, setTipo] = useState("Ahorros");
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  // Cargar las cuentas existentes del usuario
  useEffect(() => {
    const cargarCuentas = async () => {
      const res = await axios.get(`http://localhost:3000/api/cuentas/${usuario.id}`);
      setCuentas(res.data);
    };
    cargarCuentas();
  }, []);

  // Crear una nueva cuenta
  const crearCuenta = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/cuentas/crear", {
  usuario_id: usuario.id,
  tipo,
});
      alert("Cuenta creada correctamente");
      setCuentas([...cuentas, res.data.cuenta]);
    } catch (error) {
      alert("Error al crear la cuenta");
    }
  };

  return (
    <div className="cuentas-container">
      <h2>Mis Cuentas</h2>

      <form onSubmit={crearCuenta}>
        <label>Tipo de cuenta:</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="Ahorros">Ahorros</option>
          <option value="Corriente">Corriente</option>
        </select>
        <button type="submit">Crear cuenta</button>
      </form>

      <hr />

      {cuentas.length === 0 ? (
        <p>No tienes cuentas aún.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Número</th>
              <th>Tipo</th>
              <th>Saldo</th>
            </tr>
          </thead>
          <tbody>
            {cuentas.map((c, i) => (
              <tr key={i}>
                <td>{c.numero_cuenta}</td>
                <td>{c.tipo}</td>
                <td>${c.saldo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Cuentas;

