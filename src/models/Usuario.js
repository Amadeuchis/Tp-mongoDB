import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  contraseña: {
    type: String,
    required: true,
  },
  rol: {
    type: String,
    enum: ["admin", "empleado", "cliente"],
    default: "cliente",
  },
}, {
  timestamps: true // crea automáticamente createdAt y updatedAt
});

export default mongoose.model("Usuario", usuarioSchema);
