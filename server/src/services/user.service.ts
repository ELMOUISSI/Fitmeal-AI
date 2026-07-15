import { prisma } from "../config/prisma";
import { hashPassword } from "../utils/password";
import { sanitizeUser } from "./auth.service";
import { AppError } from "../middlewares/errorHandler";
import { z } from "zod";
import { updateProfileSchema } from "../utils/schemas";

export async function getUserById(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new AppError("Utilisateur introuvable.", 404);
  return sanitizeUser(user);
}

export async function updateUserProfile(
  userId: string,
  data: z.infer<typeof updateProfileSchema>
) {
  const { password, ...rest } = data;

  const updateData: Record<string, unknown> = { ...rest };
  if (password) {
    updateData.password = await hashPassword(password);
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: updateData,
  });

  return sanitizeUser(user);
}
