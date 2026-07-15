import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth";
import { getDashboardData } from "../services/dashboard.service";
import { AppError } from "../middlewares/errorHandler";

export async function getDashboard(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) throw new AppError("Non authentifié.", 401);
    const data = await getDashboardData(req.user.userId);
    res.json(data);
  } catch (err) {
    next(err);
  }
}
