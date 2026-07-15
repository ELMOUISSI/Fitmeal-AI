import { z } from "zod";

export const genderEnum = z.enum(["MALE", "FEMALE", "OTHER"]);
export const activityLevelEnum = z.enum([
  "SEDENTARY",
  "LIGHT",
  "MODERATE",
  "ACTIVE",
  "VERY_ACTIVE",
]);
export const goalEnum = z.enum(["LOSE_FAT", "MAINTAIN", "BUILD_MUSCLE"]);

export const registerSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères"),
});

export const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

export const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  age: z.number().int().positive().optional(),
  height: z.number().positive().optional(),
  weight: z.number().positive().optional(),
  gender: genderEnum.optional(),
  activityLevel: activityLevelEnum.optional(),
  goal: goalEnum.optional(),
  avatarUrl: z.string().url().optional(),
  password: z.string().min(6).optional(),
});

export const createOrderSchema = z.object({
  programId: z.string().uuid(),
});

export const aiAnalyzeSchema = z.object({
  age: z.number().int().positive(),
  weight: z.number().positive(),
  height: z.number().positive(),
  gender: genderEnum,
  activityLevel: activityLevelEnum,
  goal: goalEnum,
  budget: z.number().positive().optional(),
  mealCount: z.number().int().min(1).max(6).optional(),
  allergies: z.array(z.string()).optional().default([]),
  medicalConditions: z.array(z.string()).optional().default([]),
  preferences: z.array(z.string()).optional().default([]),
});

export const calorieCalculatorSchema = z.object({
  weightKg: z.number().positive(),
  heightCm: z.number().positive(),
  age: z.number().int().positive(),
  gender: genderEnum,
  activityLevel: activityLevelEnum,
  goal: goalEnum,
});

export const programFiltersSchema = z.object({
  minCalories: z.coerce.number().optional(),
  maxCalories: z.coerce.number().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  goal: goalEnum.optional(),
  mealCount: z.coerce.number().optional(),
  duration: z.coerce.number().optional(),
  search: z.string().optional(),
});
