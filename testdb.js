const db = require("./config/db");

db.query("SELECT 1 + 1 AS resultado", (err, results) => {
  if (err) {
    console.error("❌ Error de conexión:", err);
  } else {
    console.log("✅ Conexión OK, prueba 1+1 =", results[0].resultado);
  }
  process.exit();
});