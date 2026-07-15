export type GenderInput = "MALE" | "FEMALE" | "OTHER";
export type ActivityLevelInput =
  | "SEDENTARY"
  | "LIGHT"
  | "MODERATE"
  | "ACTIVE"
  | "VERY_ACTIVE";
export type GoalInput = "LOSE_FAT" | "MAINTAIN" | "BUILD_MUSCLE";

const ACTIVITY_MULTIPLIERS: Record<ActivityLevelInput, number> = {
  SEDENTARY: 1.2,
  LIGHT: 1.375,
  MODERATE: 1.55,
  ACTIVE: 1.725,
  VERY_ACTIVE: 1.9,
};

const GOAL_ADJUSTMENTS: Record<GoalInput, number> = {
  LOSE_FAT: -500,
  MAINTAIN: 0,
  BUILD_MUSCLE: 300,
};

export interface CalorieCalculatorInput {
  weightKg: number;
  heightCm: number;
  age: number;
  gender: GenderInput;
  activityLevel: ActivityLevelInput;
  goal: GoalInput;
}

export interface Macros {
  protein: number; // grammes
  carbs: number; // grammes
  fat: number; // grammes
}

export interface CalorieCalculatorResult {
  bmr: number;
  tdee: number;
  recommendedCalories: number;
  macros: Macros;
}

/**
 * Formule de Mifflin-St Jeor
 * Homme:  BMR = 10*poids(kg) + 6.25*taille(cm) - 5*age + 5
 * Femme:  BMR = 10*poids(kg) + 6.25*taille(cm) - 5*age - 161
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: GenderInput
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (gender === "MALE") return base + 5;
  if (gender === "FEMALE") return base - 161;
  return base - 78; // moyenne neutre pour "OTHER"
}

export function calculateMacros(
  calories: number,
  goal: GoalInput
): Macros {
  // Répartition des macros selon l'objectif (en % des calories totales)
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
    protein: Math.round((calories * proteinRatio) / 4), // 4 kcal/g
    carbs: Math.round((calories * carbsRatio) / 4), // 4 kcal/g
    fat: Math.round((calories * fatRatio) / 9), // 9 kcal/g
  };
}

export function calculateNutrition(
  input: CalorieCalculatorInput
): CalorieCalculatorResult {
  const bmr = calculateBMR(
    input.weightKg,
    input.heightCm,
    input.age,
    input.gender
  );
  const tdee = bmr * ACTIVITY_MULTIPLIERS[input.activityLevel];
  const recommendedCalories = Math.round(
    tdee + GOAL_ADJUSTMENTS[input.goal]
  );
  const macros = calculateMacros(recommendedCalories, input.goal);

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    recommendedCalories,
    macros,
  };
}
