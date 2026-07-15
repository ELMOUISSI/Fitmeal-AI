import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth";
import { updateProfileSchema } from "../utils/schemas";
import { getUserById, updateUserProfile } from "../services/user.service";
import { AppError } from "../middlewares/errorHandler";

export async function getMe(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) throw new AppError("Non authentifié.", 401);
    const user = await getUserById(req.user.userId);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

export async function updateMe(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) throw new AppError("Non authentifié.", 401);
    const data = updateProfileSchema.parse(req.body);
    const user = await updateUserProfile(req.user.userId, data);
    res.json(user);
  } catch (err) {
    next(err);
  }
}
