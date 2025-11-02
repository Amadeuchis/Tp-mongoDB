import mongoose from "mongoose";

const propiedadSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    direccion: { type: String, required: true },
    precio: { type: Number, required: true },
    descripcion: { type: String },
    disponible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Propiedad = mongoose.model("Propiedad", propiedadSchema);

export default Propiedad;
