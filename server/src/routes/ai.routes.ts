import { Router } from "express";
import { postAnalyze } from "../controllers/ai.controller";
import { authMiddleware } from "../middlewares/auth";
import { aiLimiter } from "../middlewares/rateLimit";

const router = Router();

router.post("/analyze", authMiddleware, aiLimiter, postAnalyze);

export default router;
