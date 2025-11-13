import express from "express";
import cors from "cors";
import { db } from "./db.js";
import usuariosRoutes from "./routes/usuarios.js";
import cuentasRoutes from "./routes/cuentas.js";
import transaccionesRoutes from "./routes/transacciones.js";
import prestamosRoutes from "./routes/prestamos.js";
import reportesRoutes from "./routes/reportes.js";

const app = express(); //  se declara primero

app.use(cors());
app.use(express.json());

//  y recién aquí se usan las rutas
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/cuentas", cuentasRoutes);
app.use("/api/transacciones", transaccionesRoutes);
app.use("/api/prestamos", prestamosRoutes);
app.use("/api/reportes", reportesRoutes);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
