import express from "express";
import Propiedad from "../models/Propiedad.js"; // Asegurate de tener este modelo creado

const router = express.Router();

// ✅ Obtener todas las propiedades
router.get("/", async (req, res) => {
  try {
    const propiedades = await Propiedad.find();
    res.json(propiedades);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener propiedades", error });
  }
});

// ✅ Crear una nueva propiedad
router.post("/", async (req, res) => {
  try {
    const nuevaPropiedad = new Propiedad(req.body);
    const propiedadGuardada = await nuevaPropiedad.save();
    res.status(201).json(propiedadGuardada);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear propiedad", error });
  }
});

export default router; // 👈 IMPORTANTE: esto evita el error que te sale
