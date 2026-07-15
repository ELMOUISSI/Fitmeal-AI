import { Router } from "express";
import { postOrder, getOrders } from "../controllers/order.controller";
import { authMiddleware } from "../middlewares/auth";

const router = Router();

router.post("/", authMiddleware, postOrder);
router.get("/", authMiddleware, getOrders);

export default router;
