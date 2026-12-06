import { Router } from "express";
import { SerieController } from "../controllers/serieController";

const router = Router();
const serieController = new SerieController();

router.get("/", (req, res) => serieController.listar(req, res));
router.get("/:id", (req, res) => serieController.buscarPorId(req, res));
router.post("/", (req, res) => serieController.criar(req, res));
router.put("/:id", (req, res) => serieController.atualizar(req, res));
router.delete("/:id", (req, res) => serieController.remover(req, res));

export default router;