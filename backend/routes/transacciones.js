import express from "express";
import { db } from "../db.js";

const router = express.Router();

// 🔹 Registrar un depósito
router.post("/deposito", (req, res) => {
  const { destino, monto } = req.body;

  if (!destino || !monto) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  db.query(
    "UPDATE cuentas SET saldo = saldo + ? WHERE numero_cuenta = ?",
    [monto, destino],
    (err, result) => {
      if (err) {
        console.error(" Error al realizar depósito:", err.sqlMessage);
        return res.status(500).json({ message: "Error al realizar depósito" });
      }

      // Registrar la transacción
      db.query(
        "INSERT INTO transacciones (cuenta_destino, tipo, monto) VALUES (?, 'deposito', ?)",
        [destino, monto],
        (err2) => {
          if (err2) {
            console.error("Error al registrar transacción:", err2.sqlMessage);
          }
        }
      );

      res.status(200).json({ message: "Depósito realizado correctamente" });
    }
  );
});

// 🔹 Registrar un retiro
router.post("/retiro", (req, res) => {
  const { origen, monto } = req.body;

  if (!origen || !monto) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  db.query("SELECT saldo FROM cuentas WHERE numero_cuenta = ?", [origen], (err, result) => {
    if (err || result.length === 0) {
      return res.status(404).json({ message: "Cuenta no encontrada" });
    }

    const saldoActual = result[0].saldo;
    if (saldoActual < monto) {
      return res.status(400).json({ message: "Saldo insuficiente" });
    }

    db.query(
      "UPDATE cuentas SET saldo = saldo - ? WHERE numero_cuenta = ?",
      [monto, origen],
      (err2) => {
        if (err2) {
          console.error(" Error al realizar retiro:", err2.sqlMessage);
          return res.status(500).json({ message: "Error al realizar retiro" });
        }

        db.query(
          "INSERT INTO transacciones (cuenta_origen, tipo, monto) VALUES (?, 'retiro', ?)",
          [origen, monto]
        );

        res.status(200).json({ message: "Retiro realizado correctamente" });
      }
    );
  });
});

// 🔹 Registrar una transferencia
router.post("/transferencia", (req, res) => {
  const { origen, destino, monto } = req.body;

  if (!origen || !destino || !monto) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  // Verificar que la cuenta origen tenga fondos
  db.query("SELECT saldo FROM cuentas WHERE numero_cuenta = ?", [origen], (err, result) => {
    if (err || result.length === 0) {
      return res.status(404).json({ message: "Cuenta origen no encontrada" });
    }

    const saldoActual = result[0].saldo;
    if (saldoActual < monto) {
      return res.status(400).json({ message: "Saldo insuficiente" });
    }

    // Restar del origen
    db.query("UPDATE cuentas SET saldo = saldo - ? WHERE numero_cuenta = ?", [monto, origen]);

    // Sumar al destino
    db.query("UPDATE cuentas SET saldo = saldo + ? WHERE numero_cuenta = ?", [monto, destino]);

    // Registrar transacción
    db.query(
      "INSERT INTO transacciones (cuenta_origen, cuenta_destino, tipo, monto) VALUES (?, ?, 'transferencia', ?)",
      [origen, destino, monto]()
);

    res.status(200).json({ message: "Transferencia realizada correctamente" });
  });
});

export default router;
