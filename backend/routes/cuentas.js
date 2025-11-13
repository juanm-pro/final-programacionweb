import express from "express";
import { db } from "../db.js";

const router = express.Router();

// Crear una cuenta
router.post("/crear", (req, res) => {
  const { usuario_id, tipo } = req.body;

  if (!usuario_id || !tipo) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  const numeroCuenta = "AC" + Math.floor(10000000 + Math.random() * 90000000);
  const saldoInicial = 0;

  db.query(
    "INSERT INTO cuentas (usuario_id, numero_cuenta, tipo, saldo) VALUES (?, ?, ?, ?)",
    [usuario_id, numeroCuenta, tipo, saldoInicial],
    (err, result) => {
      if (err) {
        console.error("❌ Error al crear la cuenta:", err.sqlMessage);
        return res.status(500).json({ message: "Error al crear la cuenta" });
      }
      res.status(201).json({
        message: "Cuenta creada correctamente",
        cuenta: { numero_cuenta: numeroCuenta, tipo, saldo: saldoInicial },
      });
    }
  );
});

// Obtener todas las cuentas del usuario
router.get("/:usuario_id", (req, res) => {
  const { usuario_id } = req.params;

  db.query(
    "SELECT * FROM cuentas WHERE usuario_id = ?",
    [usuario_id],
    (err, result) => {
      if (err) {
        console.error("❌ Error al obtener cuentas:", err.sqlMessage);
        return res.status(500).json({ message: "Error al obtener cuentas" });
      }
      res.status(200).json(result);
    }
  );
});

export default router;

