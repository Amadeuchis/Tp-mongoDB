// 📁 src/services/categoryService.js

//  URL segura: si import.meta.env no existe, usa localhost
const API_URL =
  typeof import.meta !== "undefined" &&
  import.meta.env &&
  import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL
    : "http://localhost:5000/api/categorias";

//  Obtener todas las categorías
export async function obtenerCategorias() {
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) throw new Error("Error al obtener categorías");
    return await respuesta.json();
  } catch (error) {
    console.error("❌ Error en obtenerCategorias:", error.message);
    return [];
  }
}

//  Crear categoría
export async function crearCategoria({ nombre, descripcion }) {
  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, descripcion }),
    });
    if (!respuesta.ok) throw new Error("Error al crear la categoría");
    return await respuesta.json();
  } catch (error) {
    console.error("❌ Error en crearCategoria:", error.message);
    throw error;
  }
}

//  Actualizar categoría
export async function actualizarCategoria(id, data) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!respuesta.ok) throw new Error("Error al actualizar la categoría");
    return await respuesta.json();
  } catch (error) {
    console.error("❌ Error en actualizarCategoria:", error.message);
    throw error;
  }
}

//  Eliminar categoría
export async function eliminarCategoria(id) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!respuesta.ok) throw new Error("Error al eliminar la categoría");
    return await respuesta.json();
  } catch (error) {
    console.error("❌ Error en eliminarCategoria:", error.message);
    throw error;
  }
}
