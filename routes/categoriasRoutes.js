// routes/categoriasRoutes.js
import express from "express";
import { crear, obtenerTodos, obtenerUno, actualizar, eliminar } from "../controllers/categoriasController.js";

const router = express.Router();

router.post("/", crear);
router.get("/", obtenerTodos);
router.get("/:id", obtenerUno);
router.put("/:id", actualizar);
router.delete("/:id", eliminar);

export default router;
