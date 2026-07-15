import { prisma } from "../config/prisma";
import { AppError } from "../middlewares/errorHandler";

/**
 * Crée une commande pour un utilisateur.
 * NOTE: Le paiement Stripe n'est pas encore intégré.
 * La commande est créée avec le statut PENDING et pourra être
 * mise à jour vers PAID via un webhook Stripe plus tard
 * (voir stripePaymentIntentId / stripeCheckoutId dans le modèle Order).
 */
export async function createOrder(userId: string, programId: string) {
  const program = await prisma.program.findUnique({ where: { id: programId } });
  if (!program) throw new AppError("Programme introuvable.", 404);

  const order = await prisma.order.create({
    data: {
      userId,
      programId,
      price: program.pricePerWeek,
      status: "PENDING",
    },
    include: { program: true },
  });

  return order;
}

export async function listUserOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: { program: true },
    orderBy: { createdAt: "desc" },
  });
}
