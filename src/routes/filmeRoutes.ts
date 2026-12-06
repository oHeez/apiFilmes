import { Router } from "express";
import * as filmeController from "../controllers/filmeController";

const router = Router();

router.get("/", filmeController.recuperarTodos);
router.get("/:id", filmeController.recuperarPorId);
router.post("/", filmeController.cadastrar);
router.put("/:id", filmeController.atualizarPorId);
router.delete("/:id", filmeController.removerPorId);

export default router;
