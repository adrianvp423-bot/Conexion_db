const express = require("express");
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Rutas
const notasRoutes = require("./routes/notasRoutes");
app.use(notasRoutes);

// Servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});