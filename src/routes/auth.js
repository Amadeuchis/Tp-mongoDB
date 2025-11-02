import express from "express";
import { registrarUsuario, loginUsuario } from "../controllers/authController.js";

const router = express.Router();

// Registro de usuario
router.post("/registro", registrarUsuario);

// Inicio de sesión
router.post("/login", loginUsuario);

export default router;
