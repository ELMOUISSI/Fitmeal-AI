import { Request, Response, NextFunction } from "express";
import { registerSchema, loginSchema } from "../utils/schemas";
import { registerUser, loginUser } from "../services/auth.service";

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const data = registerSchema.parse(req.body);
    const result = await registerUser(data.name, data.email, data.password);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const data = loginSchema.parse(req.body);
    const result = await loginUser(data.email, data.password);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}
