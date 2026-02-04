// services/categoriasService.js
import * as modelModule from "../models/categorias.js";

const Model = modelModule.Categorias || modelModule.default || Object.values(modelModule)[0];

export const create = (data) => Model.create(data);
export const findAll = () => Model.findAll();
export const findById = (id) => Model.findByPk(id);

export const updateById = async (id, data) => {
  const item = await Model.findByPk(id);
  if (!item) return null;
  await item.update(data);
  return item;
};

export const deleteById = async (id) => {
  const item = await Model.findByPk(id);
  if (!item) return null;
  await item.destroy();
  return item;
};
