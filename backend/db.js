import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Jm140367*", // tu contraseña
  database: "banco_estebanquito",
});

db.connect((err) => {
  if (err) {
    console.error("Error al conectar a la base de datos:", err);
    return;
  }
  console.log(" Conectado a la base de datos MySQL");
});

// 👇 Exportación correcta (export nombrado)
export { db };
