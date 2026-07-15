import { Router } from "express";
import { getPrograms, getProgram } from "../controllers/program.controller";

const router = Router();

router.get("/", getPrograms);
router.get("/:id", getProgram);

export default router;
