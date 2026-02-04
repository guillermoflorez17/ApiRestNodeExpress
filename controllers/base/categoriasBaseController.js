// controllers/base/categoriasBaseController.js
import * as service from "../../services/categoriasService.js";

export const createItem = async (req, res) => {
  try {
    const nuevo = await service.create(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear", error });
  }
};

export const getAll = async (req, res) => {
  try {
    const lista = await service.findAll();
    res.json(lista);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener", error });
  }
};

export const getById = async (req, res) => {
  try {
    const item = await service.findById(req.params.id);
    if (!item) return res.status(404).json({ mensaje: "No encontrado" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener", error });
  }
};

export const updateItem = async (req, res) => {
  try {
    const updated = await service.updateById(req.params.id, req.body);
    if (!updated) return res.status(404).json({ mensaje: "No encontrado" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar", error });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const deleted = await service.deleteById(req.params.id);
    if (!deleted) return res.status(404).json({ mensaje: "No encontrado" });
    res.json({ mensaje: "Eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar", error });
  }
};
