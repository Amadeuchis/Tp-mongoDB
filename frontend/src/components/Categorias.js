import { useEffect, useState } from "react";
import {
  obtenerCategorias,
  crearCategoria,
  eliminarCategoria,
  actualizarCategoria,
} from "../services/categoryService";

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [nombreEditado, setNombreEditado] = useState("");
  const [mensaje, setMensaje] = useState(null);

  // 🔹 Cargar categorías al montar el componente
  useEffect(() => {
    const fetchData = async () => {
      const data = await obtenerCategorias();
      setCategorias(data);
    };
    fetchData();
  }, []);

  // ✅ Mostrar mensajes por 3 segundos
  const mostrarMensaje = (texto, tipo = "info") => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje(null), 3000);
  };

  // 🔹 Crear nueva categoría con validaciones
  const handleSubmit = async (e) => {
    e.preventDefault();
    const nombreTrimmed = nuevaCategoria.trim();
    if (nombreTrimmed.length < 3) {
      mostrarMensaje("⚠️ El nombre debe tener al menos 3 caracteres", "error");
      return;
    }

    const yaExiste = categorias.some(
      (cat) => cat.nombre.toLowerCase() === nombreTrimmed.toLowerCase()
    );
    if (yaExiste) {
      mostrarMensaje("⚠️ Ya existe una categoría con ese nombre", "error");
      return;
    }

    try {
      const creada = await crearCategoria({ nombre: nombreTrimmed, descripcion: "" });
      setCategorias([...categorias, creada]);
      setNuevaCategoria("");
      mostrarMensaje("✅ Categoría creada con éxito", "success");
    } catch {
      mostrarMensaje("❌ Error al crear la categoría", "error");
    }
  };

  // 🔹 Eliminar una categoría
  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que querés eliminar esta categoría?")) return;

    try {
      await eliminarCategoria(id);
      setCategorias(categorias.filter((cat) => cat._id !== id));
      mostrarMensaje("🗑️ Categoría eliminada", "success");
    } catch {
      mostrarMensaje("❌ Error al eliminar", "error");
    }
  };

  // 🔹 Activar modo edición
  const handleEditar = (cat) => {
    setEditandoId(cat._id);
    setNombreEditado(cat.nombre);
  };

  // 🔹 Guardar cambios con validación
  const handleGuardarEdicion = async (id) => {
    const nombreTrimmed = nombreEditado.trim();
    if (nombreTrimmed.length < 3) {
      mostrarMensaje("⚠️ El nombre debe tener al menos 3 caracteres", "error");
      return;
    }

    try {
      const actualizada = await actualizarCategoria(id, { nombre: nombreTrimmed });
      setCategorias(categorias.map((cat) => (cat._id === id ? actualizada : cat)));
      setEditandoId(null);
      mostrarMensaje("✏️ Categoría actualizada", "success");
    } catch {
      mostrarMensaje("❌ Error al actualizar", "error");
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "30px auto",
        backgroundColor: "#f9f9f9",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
        📂 Gestión de Categorías
      </h2>

      {/* Mensaje visual */}
      {mensaje && (
        <div
          style={{
            textAlign: "center",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            backgroundColor:
              mensaje.tipo === "success"
                ? "#d4edda"
                : mensaje.tipo === "error"
                ? "#f8d7da"
                : "#fff3cd",
            color:
              mensaje.tipo === "success"
                ? "#155724"
                : mensaje.tipo === "error"
                ? "#721c24"
                : "#856404",
            border:
              mensaje.tipo === "success"
                ? "1px solid #c3e6cb"
                : mensaje.tipo === "error"
                ? "1px solid #f5c6cb"
                : "1px solid #ffeeba",
          }}
        >
          {mensaje.texto}
        </div>
      )}

      {/* Formulario de creación */}
      <form
        onSubmit={handleSubmit}
        style={{ marginBottom: "20px", display: "flex", justifyContent: "center", gap: "10px" }}
      >
        <input
          type="text"
          placeholder="Nombre de la categoría"
          value={nuevaCategoria}
          onChange={(e) => setNuevaCategoria(e.target.value)}
          style={{ flex: 1, padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 12px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Agregar
        </button>
      </form>

      {/* Listado de categorías */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {categorias.map((cat) => (
          <li
            key={cat._id}
            style={{
              marginBottom: "10px",
              backgroundColor: "#fff",
              padding: "10px",
              borderRadius: "6px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {editandoId === cat._id ? (
              <>
                <input
                  type="text"
                  value={nombreEditado}
                  onChange={(e) => setNombreEditado(e.target.value)}
                  style={{ flex: 1, marginRight: "10px", padding: "6px", border: "1px solid #ccc", borderRadius: "4px" }}
                />
                <button
                  onClick={() => handleGuardarEdicion(cat._id)}
                  style={{
                    backgroundColor: "#28a745",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "6px 10px",
                    cursor: "pointer",
                    marginRight: "5px",
                  }}
                >
                  💾
                </button>
                <button
                  onClick={() => setEditandoId(null)}
                  style={{
                    backgroundColor: "#dc3545",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "6px 10px",
                    cursor: "pointer",
                  }}
                >
                  ❌
                </button>
              </>
            ) : (
              <>
                <span style={{ flex: 1 }}>{cat.nombre}</span>
                <div>
                  <button
                    onClick={() => handleEditar(cat)}
                    style={{
                      backgroundColor: "#ffc107",
                      border: "none",
                      color: "#000",
                      borderRadius: "6px",
                      padding: "6px 10px",
                      cursor: "pointer",
                      marginRight: "5px",
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleEliminar(cat._id)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      {categorias.length === 0 && (
        <p style={{ textAlign: "center", color: "#777" }}>No hay categorías registradas.</p>
      )}
    </div>
  );
}
