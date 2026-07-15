import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import { AppError } from "../middlewares/errorHandler";
import { z } from "zod";
import { programFiltersSchema } from "../utils/schemas";

export async function listPrograms(
  filters: z.infer<typeof programFiltersSchema>
) {
  const where: Prisma.ProgramWhereInput = { isActive: true };

  if (filters.minCalories || filters.maxCalories) {
    where.calories = {
      ...(filters.minCalories ? { gte: filters.minCalories } : {}),
      ...(filters.maxCalories ? { lte: filters.maxCalories } : {}),
    };
  }

  if (filters.minPrice || filters.maxPrice) {
    where.pricePerWeek = {
      ...(filters.minPrice ? { gte: filters.minPrice } : {}),
      ...(filters.maxPrice ? { lte: filters.maxPrice } : {}),
    };
  }

  if (filters.goal) where.goal = filters.goal;
  if (filters.mealCount) where.mealCount = filters.mealCount;
  if (filters.duration) where.durationWeeks = filters.duration;

  if (filters.search) {
    where.OR = [
      { name: { contains: filters.search, mode: "insensitive" } },
      { description: { contains: filters.search, mode: "insensitive" } },
    ];
  }

  return prisma.program.findMany({
    where,
    orderBy: { calories: "asc" },
  });
}

export async function getProgramById(id: string) {
  const program = await prisma.program.findUnique({ where: { id } });
  if (!program) throw new AppError("Programme introuvable.", 404);
  return program;
}
