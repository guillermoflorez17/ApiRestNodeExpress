// autocrud.js
import fs from "fs";
import path from "path";

const MODELS_DIR = "./models";
const ROUTES_DIR = "./routes";
const CONTROLLERS_DIR = "./controllers";
const BASE_CONTROLLERS_DIR = "./controllers/base";
const SERVICES_DIR = "./services";

fs.mkdirSync(ROUTES_DIR, { recursive: true });
fs.mkdirSync(CONTROLLERS_DIR, { recursive: true });
fs.mkdirSync(BASE_CONTROLLERS_DIR, { recursive: true });
fs.mkdirSync(SERVICES_DIR, { recursive: true });

const modelFiles = fs
  .readdirSync(MODELS_DIR)
  .filter((f) => f.endsWith(".js"));

for (const modelFile of modelFiles) {
  const baseName = path.basename(modelFile, ".js"); // productos, log, clientes...
  const serviceName = `${baseName}Service.js`;
  const baseControllerName = `${baseName}BaseController.js`;
  const controllerName = `${baseName}Controller.js`;
  const routesName = `${baseName}Routes.js`;

  // RUTA base (plural/singular) -> se usa el nombre del archivo como path
  // Ej: productosRoutes.js => /productos
  const routePath = `/${baseName}`;

  // 1) SERVICE (siempre lo escribimos)
  const serviceContent = `// services/${serviceName}
import * as modelModule from "../models/${modelFile}";

const Model = modelModule.${capitalize(baseName)} || modelModule.default || Object.values(modelModule)[0];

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
`;
  fs.writeFileSync(path.join(SERVICES_DIR, serviceName), serviceContent, "utf8");

  // 2) BASE CONTROLLER (siempre lo escribimos)
  const baseControllerContent = `// controllers/base/${baseControllerName}
import * as service from "../../services/${baseName}Service.js";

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
`;
  fs.writeFileSync(path.join(BASE_CONTROLLERS_DIR, baseControllerName), baseControllerContent, "utf8");

  // 3) CONTROLLER (solo si NO existe, para no machacar los tuyos actuales)
  const controllerPath = path.join(CONTROLLERS_DIR, controllerName);
  if (!fs.existsSync(controllerPath)) {
    const controllerContent = `// controllers/${controllerName}
import * as Base from "./base/${baseControllerName}";

export const crear = Base.createItem;
export const obtenerTodos = Base.getAll;
export const obtenerUno = Base.getById;
export const actualizar = Base.updateItem;
export const eliminar = Base.deleteItem;
`;
    fs.writeFileSync(controllerPath, controllerContent, "utf8");
  }

  // 4) ROUTES (solo si NO existe)
  const routesPath = path.join(ROUTES_DIR, routesName);
  if (!fs.existsSync(routesPath)) {
    const routesContent = `// routes/${routesName}
import express from "express";
import { crear, obtenerTodos, obtenerUno, actualizar, eliminar } from "../controllers/${controllerName}";

const router = express.Router();

router.post("/", crear);
router.get("/", obtenerTodos);
router.get("/:id", obtenerUno);
router.put("/:id", actualizar);
router.delete("/:id", eliminar);

export default router;
`;
    fs.writeFileSync(routesPath, routesContent, "utf8");
  }

  console.log(`✅ Generado: ${baseName} -> ${routePath}`);
}

console.log("🎉 AutoCRUD terminado.");

function capitalize(str) {
  // productos -> Productos, log -> Log
  return str.charAt(0).toUpperCase() + str.slice(1);
}
