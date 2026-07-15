import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth";
import { aiAnalyzeSchema } from "../utils/schemas";
import { analyzeUserNutrition } from "../services/ai.service";
import { AppError } from "../middlewares/errorHandler";

export async function postAnalyze(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) throw new AppError("Non authentifié.", 401);
    const data = aiAnalyzeSchema.parse(req.body);
    const result = await analyzeUserNutrition(req.user.userId, data);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}
