import { ActivityLevel, Gender, Goal } from "@/types";

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  SEDENTARY: 1.2,
  LIGHT: 1.375,
  MODERATE: 1.55,
  ACTIVE: 1.725,
  VERY_ACTIVE: 1.9,
};

const GOAL_ADJUSTMENTS: Record<Goal, number> = {
  LOSE_FAT: -500,
  MAINTAIN: 0,
  BUILD_MUSCLE: 300,
};

export interface CalorieCalculatorInput {
  weightKg: number;
  heightCm: number;
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: Goal;
}

export interface Macros {
  protein: number;
  carbs: number;
  fat: number;
}

export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: Gender
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (gender === "MALE") return base + 5;
  if (gender === "FEMALE") return base - 161;
  return base - 78;
}

export function calculateMacros(calories: number, goal: Goal): Macros {
  let proteinRatio = 0.3;
  let fatRatio = 0.3;
  let carbsRatio = 0.4;

  if (goal === "LOSE_FAT") {
    proteinRatio = 0.35;
    fatRatio = 0.3;
    carbsRatio = 0.35;
  } else if (goal === "BUILD_MUSCLE") {
    proteinRatio = 0.3;
    fatRatio = 0.25;
    carbsRatio = 0.45;
  }

  return {
    protein: Math.round((calories * proteinRatio) / 4),
    carbs: Math.round((calories * carbsRatio) / 4),
    fat: Math.round((calories * fatRatio) / 9),
  };
}

export function calculateNutrition(input: CalorieCalculatorInput) {
  const bmr = calculateBMR(
    input.weightKg,
    input.heightCm,
    input.age,
    input.gender
  );
  const tdee = bmr * ACTIVITY_MULTIPLIERS[input.activityLevel];
  const recommendedCalories = Math.round(tdee + GOAL_ADJUSTMENTS[input.goal]);
  const macros = calculateMacros(recommendedCalories, input.goal);

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    recommendedCalories,
    macros,
  };
}
