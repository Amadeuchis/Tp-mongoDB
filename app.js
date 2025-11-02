import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import usuariosRoutes from "./src/routes/usuarios.js"; // 👤 Rutas de usuarios
import propiedadesRoutes from "./src/routes/propiedades.js"; // 🏠 Rutas de propiedades
import authRoutes from "./src/routes/auth.js"; // 🔐 Rutas de autenticación (login/registro)
import categoriesRoutes from "./src/routes/categories.js"; // 🏷️ Rutas de categorías

// Configurar variables de entorno
dotenv.config();

console.log("🔹 Leyendo variables de entorno...");
console.log("MONGO_URI =", process.env.MONGO_URI);
console.log("PORT =", process.env.PORT);
console.log("JWT_SECRET =", process.env.JWT_SECRET);

// Crear la app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
console.log("🔹 Intentando conectar a MongoDB...");
connectDB();

// Rutas principales
app.use("/api/usuarios", usuariosRoutes); // 👤 Usuarios
app.use("/api/propiedades", propiedadesRoutes); // 🏠 Propiedades
app.use("/api/auth", authRoutes); // 🔐 Autenticación (registro y login)
app.use("/api/categorias", categoriesRoutes); // 🏷️ Categorías

// Ruta base de prueba
app.get("/", (req, res) => {
  res.send("✅ API funcionando correctamente");
});

// Puerto
const PORT = process.env.PORT || 5000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en el puerto ${PORT}`);
});
