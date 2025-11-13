import express from "express";
import { db } from "../db.js";

const router = express.Router();

// Reportes financieros
router.get("/:usuario_id", (req, res) => {
  const { usuario_id } = req.params;

  // INGRESOS (depósitos o dinero recibido por transferencia)
  const queryIngresos = `
    SELECT SUM(monto) AS total_ingresos
    FROM transacciones
    WHERE tipo = 'deposito'
    OR cuenta_destino IN (
      SELECT numero_cuenta FROM cuentas WHERE usuario_id = ?
    )
  `;

  // EGRESOS (retiros o dinero enviado en transferencias)
  const queryEgresos = `
    SELECT SUM(monto) AS total_egresos
    FROM transacciones
    WHERE tipo = 'retiro'
    OR cuenta_origen IN (
      SELECT numero_cuenta FROM cuentas WHERE usuario_id = ?
    )
  `;

  // DEUDAS (préstamos pendientes)
  const queryDeudas = `
    SELECT SUM(monto) AS total_deudas
    FROM prestamos
    WHERE usuario_id = ? AND estado = 'pendiente'
  `;

  db.query(queryIngresos, [usuario_id], (err, ingresos) => {
    if (err) {
      console.error("❌ Error ingresos:", err.sqlMessage);
      return res.status(500).json({ message: "Error ingresos" });
    }

    db.query(queryEgresos, [usuario_id], (err2, egresos) => {
      if (err2) {
        console.error("❌ Error egresos:", err2.sqlMessage);
        return res.status(500).json({ message: "Error egresos" });
      }

      db.query(queryDeudas, [usuario_id], (err3, deudas) => {
        if (err3) {
          console.error("❌ Error deudas:", err3.sqlMessage);
          return res.status(500).json({ message: "Error deudas" });
        }

        res.status(200).json({
          ingresos: ingresos[0].total_ingresos || 0,
          egresos: egresos[0].total_egresos || 0,
          deudas: deudas[0].total_deudas || 0,
        });
      });
    });
  });
});

export default router;

