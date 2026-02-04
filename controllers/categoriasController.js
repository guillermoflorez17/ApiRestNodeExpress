// controllers/categoriasController.js
import * as Base from "./base/categoriasBaseController.js";

export const crear = Base.createItem;
export const obtenerTodos = Base.getAll;
export const obtenerUno = Base.getById;
export const actualizar = Base.updateItem;
export const eliminar = Base.deleteItem;
