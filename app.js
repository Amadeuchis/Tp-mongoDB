import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

import usuariosRoutes from "./src/routes/usuarios.js";
import propiedadesRoutes from "./src/routes/propiedades.js";
import authRoutes from "./src/routes/auth.js";
import categoriesRoutes from "./src/routes/categories.js";
import productosRoutes from "./src/routes/productos.js";  // 🛒 AGREGADO

// Configurar variables de entorno
dotenv.config();

// Crear la app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
connectDB();

// Rutas principales
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/propiedades", propiedadesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/categorias", categoriesRoutes);
app.use("/api/productos", productosRoutes); // 🛒 AGREGADO

// Ruta base
app.get("/", (req, res) => {
  res.send("✅ API funcionando correctamente");
});

// Puerto
const PORT = process.env.PORT || 5000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(🚀 Servidor escuchando en el puerto ${PORT});
});