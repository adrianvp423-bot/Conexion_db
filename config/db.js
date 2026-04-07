const mysql = require("mysql2");

const conexion = mysql.createPool({
  host: "bucn9hvraaujeht8ybej-mysql.services.clever-cloud.com",
  user: "uaus9vlfpwpid3ho",
  password: "DluIUtqkHkqo7ua6EwCz",
  database: "bucn9hvraaujeht8ybej",
  port: 3306
});

// Test rápido de conexión al iniciar
conexion.getConnection((err, conn) => {
  if (err) {
    console.error("❌ Error al conectar a MySQL:", err);
  } else {
    console.log("🚀 Conectado a MySQL correctamente");
    conn.release();
  }
});

module.exports = conexion;