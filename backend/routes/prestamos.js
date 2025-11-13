import express from "express";
import { db } from "../db.js";

const router = express.Router();

// Solicitar préstamo
router.post("/solicitar", (req, res) => {
  const { usuario_id, monto, plazo } = req.body;

  if (!usuario_id || !monto || !plazo) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  // Insertar préstamo en la tabla
  db.query(
    "INSERT INTO prestamos (usuario_id, monto, plazo, estado) VALUES (?, ?, ?, 'pendiente')",
    [usuario_id, monto, plazo],
    (err, result) => {
      if (err) {
        console.error("❌ Error al solicitar préstamo:", err.sqlMessage);
        return res.status(500).json({ message: "Error al solicitar préstamo" });
      }

      // Acreditar el dinero en la primera cuenta del usuario
      db.query(
        "UPDATE cuentas SET saldo = saldo + ? WHERE usuario_id = ? LIMIT 1",
        [monto, usuario_id],
        (err2) => {
          if (err2) {
            console.error("❌ Error al abonar préstamo:", err2.sqlMessage);
            return res.status(500).json({ message: "Error al abonar préstamo" });
          }

          res.status(200).json({ message: "Préstamo solicitado correctamente" });
        }
      );
    }
  );
});

export default router;


