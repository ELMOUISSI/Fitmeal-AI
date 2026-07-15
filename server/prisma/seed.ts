import { PrismaClient, Goal } from "@prisma/client";
import { calculateMacros } from "../src/utils/calorieCalculator";

const prisma = new PrismaClient();

interface ProgramSeed {
  calories: number;
  pricePerWeek: number;
  goal: Goal;
  mealCount: number;
  durationWeeks: number;
}

const PROGRAMS: ProgramSeed[] = [
  { calories: 1500, pricePerWeek: 250, goal: "LOSE_FAT", mealCount: 4, durationWeeks: 4 },
  { calories: 1600, pricePerWeek: 260, goal: "LOSE_FAT", mealCount: 4, durationWeeks: 4 },
  { calories: 1700, pricePerWeek: 270, goal: "LOSE_FAT", mealCount: 4, durationWeeks: 4 },
  { calories: 1800, pricePerWeek: 280, goal: "MAINTAIN", mealCount: 5, durationWeeks: 4 },
  { calories: 2000, pricePerWeek: 300, goal: "MAINTAIN", mealCount: 5, durationWeeks: 4 },
  { calories: 2200, pricePerWeek: 320, goal: "MAINTAIN", mealCount: 5, durationWeeks: 4 },
  { calories: 2400, pricePerWeek: 340, goal: "BUILD_MUSCLE", mealCount: 5, durationWeeks: 4 },
  { calories: 2500, pricePerWeek: 350, goal: "BUILD_MUSCLE", mealCount: 6, durationWeeks: 4 },
  { calories: 2700, pricePerWeek: 380, goal: "BUILD_MUSCLE", mealCount: 6, durationWeeks: 4 },
  { calories: 3000, pricePerWeek: 420, goal: "BUILD_MUSCLE", mealCount: 6, durationWeeks: 4 },
];

const GOAL_LABELS: Record<Goal, string> = {
  LOSE_FAT: "Perte de gras",
  MAINTAIN: "Maintien",
  BUILD_MUSCLE: "Prise de masse",
};

async function main() {
  console.log("🌱 Suppression des anciens programmes...");
  await prisma.program.deleteMany();

  console.log("🌱 Création des programmes alimentaires...");

  for (const p of PROGRAMS) {
    const macros = calculateMacros(p.calories, p.goal);
    await prisma.program.create({
      data: {
        name: `Programme ${p.calories} Calories`,
        description: `Plan nutritionnel complet à ${p.calories} kcal/jour, conçu pour l'objectif "${GOAL_LABELS[p.goal]}". Comprend ${p.mealCount} repas équilibrés par jour, préparés avec des ingrédients frais et de qualité.`,
        calories: p.calories,
        protein: macros.protein,
        carbs: macros.carbs,
        fat: macros.fat,
        pricePerWeek: p.pricePerWeek,
        mealCount: p.mealCount,
        durationWeeks: p.durationWeeks,
        goal: p.goal,
      },
    });
  }

  console.log(`✅ ${PROGRAMS.length} programmes créés avec succès.`);
}

main()
  .catch((e) => {
    console.error("❌ Erreur pendant le seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
