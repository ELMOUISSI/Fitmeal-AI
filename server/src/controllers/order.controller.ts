import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/auth";
import { createOrderSchema } from "../utils/schemas";
import { createOrder, listUserOrders } from "../services/order.service";
import { AppError } from "../middlewares/errorHandler";

export async function postOrder(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) throw new AppError("Non authentifié.", 401);
    const data = createOrderSchema.parse(req.body);
    const order = await createOrder(req.user.userId, data.programId);
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
}

export async function getOrders(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) throw new AppError("Non authentifié.", 401);
    const orders = await listUserOrders(req.user.userId);
    res.json(orders);
  } catch (err) {
    next(err);
  }
}
