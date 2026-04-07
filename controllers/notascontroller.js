const db = require("../config/db");

// Obtener todas las notas
exports.getNotas = (req, res) => {
  db.query("SELECT * FROM notas_db", (err, results) => {
    if (err) return res.json({ error: err });
    res.json(results);
  });
};

// Obtener una nota
exports.getNota = (req, res) => {
  db.query(
    "SELECT * FROM notas_db WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) return res.json({ error: err });
      res.json(results[0]);
    }
  );
};

// Crear nueva nota
exports.createNota = (req, res) => {
  const { nombre, descripcion, nota } = req.body;

  db.query(
    "INSERT INTO notas_db (nombre, descripcion, nota) VALUES (?, ?, ?)",
    [nombre, descripcion, nota],
    (err) => {
      if (err) return res.json({ error: err });
      res.json({ mensaje: "Nota guardada" });
    }
  );
};

// Actualizar nota
exports.updateNota = (req, res) => {
  const { nombre, descripcion, nota } = req.body;

  db.query(
    "UPDATE notas_db SET nombre=?, descripcion=?, nota=? WHERE id=?",
    [nombre, descripcion, nota, req.params.id],
    (err) => {
      if (err) return res.json({ error: err });
      res.json({ mensaje: "Nota actualizada" });
    }
  );
};

// Eliminar nota
exports.deleteNota = (req, res) => {
  db.query(
    "DELETE FROM notas_db WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.json({ error: err });
      res.json({ mensaje: "Nota eliminada" });
    }
  );
}; 