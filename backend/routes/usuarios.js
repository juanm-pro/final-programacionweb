import express from "express";
import bcrypt from "bcrypt";
import { db } from "../db.js";

const router = express.Router();

// Registro
router.post("/register", async (req, res) => {
  const { nombre, email, contrasena } = req.body;

  if (!nombre || !email || !contrasena) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  const hashed = await bcrypt.hash(contrasena, 10);

  db.query(
    "INSERT INTO usuarios (nombre, email, contrasena) VALUES (?, ?, ?)",
    [nombre, email, hashed],
    (err, result) => {
      if (err) {
        console.error("Error al registrar:", err);
        return res.status(500).json({ message: "Error al registrar" });
      }
      res.status(201).json({ message: "Usuario registrado correctamente" });
    }
  );
});

// Login
router.post("/login", (req, res) => {
  const { email, contrasena } = req.body;

  db.query("SELECT * FROM usuarios WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "Error en el servidor" });
    if (result.length === 0) return res.status(401).json({ message: "Usuario no encontrado" });

    const usuario = result[0];
    const valid = await bcrypt.compare(contrasena, usuario.contrasena);

    if (!valid) return res.status(401).json({ message: "Contraseña incorrecta" });

    res.status(200).json({
      message: "Inicio de sesión exitoso",
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email }
    });
  });
});

export default router;

