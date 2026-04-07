const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/notasController");

// Rutas API
router.get("/api/notas", ctrl.getNotas);
router.get("/api/notas/:id", ctrl.getNota);
router.post("/api/notas", ctrl.createNota);
router.put("/api/notas/:id", ctrl.updateNota);
router.delete("/api/notas/:id", ctrl.deleteNota);

module.exports = router;