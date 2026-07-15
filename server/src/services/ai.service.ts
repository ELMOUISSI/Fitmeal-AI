import OpenAI from "openai";
import { z } from "zod";
import { env } from "../config/env";
import { prisma } from "../config/prisma";
import { aiAnalyzeSchema } from "../utils/schemas";
import { calculateNutrition } from "../utils/calorieCalculator";
import { AppError } from "../middlewares/errorHandler";

const openai = env.openaiApiKey
  ? new OpenAI({ apiKey: env.openaiApiKey })
  : null;

export interface AIAnalysisResult {
  recommendedCalories: number;
  recommendedProgram: string;
  goal: string;
  protein: string;
  carbs: string;
  fat: string;
  reason: string;
  tips: string[];
}

const SYSTEM_PROMPT = `Tu es un nutritionniste certifié.
Analyse les informations fournies par l'utilisateur.
Calcule les calories recommandées.
Choisis le meilleur programme parmi les programmes disponibles (1500 à 3000 kcal, par paliers de 100/200 kcal).
Explique pourquoi ce choix est le plus adapté.
Donne 3 conseils nutrition personnalisés.
Retourne UNIQUEMENT un objet JSON valide, sans texte additionnel, sans balises markdown, au format suivant:
{
  "recommendedCalories": number,
  "recommendedProgram": string,
  "goal": string,
  "protein": string,
  "carbs": string,
  "fat": string,
  "reason": string,
  "tips": string[]
}`;

export async function analyzeUserNutrition(
  userId: string,
  input: z.infer<typeof aiAnalyzeSchema>
): Promise<AIAnalysisResult> {
  // Calcul de secours (déterministe) basé sur Mifflin-St Jeor,
  // utilisé si OpenAI n'est pas configuré ou en cas d'erreur.
  const fallbackCalculation = calculateNutrition({
    weightKg: input.weight,
    heightCm: input.height,
    age: input.age,
    gender: input.gender,
    activityLevel: input.activityLevel,
    goal: input.goal,
  });

  let result: AIAnalysisResult;

  if (!openai) {
    result = buildFallbackResult(input, fallbackCalculation);
  } else {
    try {
      const userPrompt = `Voici les informations de l'utilisateur:
- Âge: ${input.age} ans
- Poids: ${input.weight} kg
- Taille: ${input.height} cm
- Sexe: ${input.gender}
- Niveau d'activité: ${input.activityLevel}
- Objectif: ${input.goal}
- Budget hebdomadaire: ${input.budget ?? "non précisé"} DH
- Nombre de repas souhaité: ${input.mealCount ?? "non précisé"}
- Allergies: ${input.allergies?.join(", ") || "aucune"}
- Maladies: ${input.medicalConditions?.join(", ") || "aucune"}
- Préférences alimentaires: ${input.preferences?.join(", ") || "aucune"}

Calcul de référence (Mifflin-St Jeor): BMR=${fallbackCalculation.bmr}, TDEE=${fallbackCalculation.tdee}, calories recommandées=${fallbackCalculation.recommendedCalories}.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0.4,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
      });

      const raw = completion.choices[0]?.message?.content;
      if (!raw) throw new Error("Réponse vide de l'IA.");
      result = JSON.parse(raw) as AIAnalysisResult;
    } catch (err) {
      console.error("[AI SERVICE] Erreur OpenAI, utilisation du fallback:", err);
      result = buildFallbackResult(input, fallbackCalculation);
    }
  }

  await prisma.aIAnalysis.create({
    data: {
      userId,
      recommendedCalories: result.recommendedCalories,
      recommendedProgram: result.recommendedProgram,
      goal: result.goal,
      protein: result.protein,
      carbs: result.carbs,
      fat: result.fat,
      tips: result.tips,
      reason: result.reason,
    },
  });

  return result;
}

function buildFallbackResult(
  input: z.infer<typeof aiAnalyzeSchema>,
  calc: ReturnType<typeof calculateNutrition>
): AIAnalysisResult {
  // Arrondi au palier de programme le plus proche (1500 -> 3000)
  const tiers = [1500, 1600, 1700, 1800, 2000, 2200, 2400, 2500, 2700, 3000];
  const closest = tiers.reduce((prev, curr) =>
    Math.abs(curr - calc.recommendedCalories) <
    Math.abs(prev - calc.recommendedCalories)
      ? curr
      : prev
  );

  return {
    recommendedCalories: closest,
    recommendedProgram: `Programme ${closest} Calories`,
    goal: input.goal,
    protein: `${calc.macros.protein} g`,
    carbs: `${calc.macros.carbs} g`,
    fat: `${calc.macros.fat} g`,
    reason:
      "Ce programme correspond à vos besoins caloriques estimés selon la formule de Mifflin-St Jeor, ajustée selon votre niveau d'activité et votre objectif.",
    tips: [
      "Répartissez vos protéines sur tous les repas de la journée.",
      "Buvez au moins 1.5 à 2 litres d'eau par jour.",
      "Privilégiez les aliments non transformés et riches en fibres.",
    ],
  };
}

export async function listUserAnalyses(userId: string) {
  return prisma.aIAnalysis.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}
