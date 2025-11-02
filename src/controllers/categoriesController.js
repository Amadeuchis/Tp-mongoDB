import Category from "../models/Category.js";

// Crear categoría
export const createCategory = async (req, res) => {
  try {
    const { nombre } = req.body;

    // Validar que se envíe el nombre
    if (!nombre) {
      return res.status(400).json({ mensaje: "El nombre es obligatorio" });
    }

    // Verificar que no exista una categoría con el mismo nombre
    const existente = await Category.findOne({ nombre });
    if (existente) {
      return res.status(400).json({ mensaje: "Ya existe una categoría con ese nombre" });
    }

    // Crear y guardar la nueva categoría
    const nuevaCategoria = new Category({ nombre });
    await nuevaCategoria.save();

    res.status(201).json({ mensaje: "Categoría creada correctamente", categoria: nuevaCategoria });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al crear la categoría" });
  }
};

// Listar todas las categorías
export const getCategories = async (req, res) => {
  try {
    const categorias = await Category.find().sort({ createdAt: -1 });
    res.json(categorias);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al obtener categorías" });
  }
};

// Obtener una categoría por ID
export const getCategoryById = async (req, res) => {
  try {
    const categoria = await Category.findById(req.params.id);
    if (!categoria) {
      return res.status(404).json({ mensaje: "Categoría no encontrada" });
    }
    res.json(categoria);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al obtener la categoría" });
  }
};

// Actualizar categoría
export const updateCategory = async (req, res) => {
  try {
    const { nombre } = req.body;
    const categoria = await Category.findByIdAndUpdate(
      req.params.id,
      { nombre },
      { new: true }
    );
    if (!categoria) {
      return res.status(404).json({ mensaje: "Categoría no encontrada" });
    }
    res.json({ mensaje: "Categoría actualizada", categoria });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al actualizar la categoría" });
  }
};

// Eliminar categoría
export const deleteCategory = async (req, res) => {
  try {
    const categoria = await Category.findByIdAndDelete(req.params.id);
    if (!categoria) {
      return res.status(404).json({ mensaje: "Categoría no encontrada" });
    }
    res.json({ mensaje: "Categoría eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al eliminar la categoría" });
  }
};
