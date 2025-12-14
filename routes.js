const express = require("express");
const router = express.Router();
const { tasks } = require("./data");

router.get("/tasks", (req, res) => {
  res.json(tasks);
});

router.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = tasks.find((t) => t.id === id);
  if (!item) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }
  res.json(item);
});

router.post("/tasks", (req, res) => {
  const { titulo, descripcion, completada } = req.body;
  if (typeof titulo !== "string" || titulo.trim() === "") {
    return res
      .status(400)
      .json({ error: "titulo es requerido y debe ser string" });
  }
  if (typeof completada !== "boolean") {
    return res
      .status(400)
      .json({ error: "completada es requerida y debe ser boolean" });
  }
  if (descripcion !== undefined && typeof descripcion !== "string") {
    return res.status(400).json({ error: "descripcion debe ser string" });
  }
  const id = tasks.length + 1;
  const nueva = {
    id,
    titulo: titulo.trim(),
    descripcion: descripcion || "",
    completada,
  };
  tasks.push(nueva);
  res.status(201).json(nueva);
});

router.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }
  const { titulo, descripcion, completada } = req.body;
  const hasAnyField =
    titulo !== undefined || descripcion !== undefined || completada !== undefined;
  if (!hasAnyField) {
    return res
      .status(400)
      .json({ error: "Debe proporcionar al menos un campo para actualizar" });
  }
  if (titulo !== undefined && (typeof titulo !== "string" || titulo.trim() === "")) {
    return res.status(400).json({ error: "titulo debe ser string" });
  }
  if (descripcion !== undefined && typeof descripcion !== "string") {
    return res.status(400).json({ error: "descripcion debe ser string" });
  }
  if (completada !== undefined && typeof completada !== "boolean") {
    return res.status(400).json({ error: "completada debe ser boolean" });
  }
  const actual = tasks[idx];
  if (titulo !== undefined) actual.titulo = titulo.trim();
  if (descripcion !== undefined) actual.descripcion = descripcion;
  if (completada !== undefined) actual.completada = completada;
  res.json(actual);
});

router.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }
  const [eliminada] = tasks.splice(idx, 1);
  res.json({ eliminado: eliminada });
});

module.exports = router;
