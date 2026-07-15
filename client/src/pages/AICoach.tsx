import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Sparkles, Loader2, Lightbulb } from "lucide-react";
import { analyzeAIRequest, AIAnalyzeInput } from "@/lib/endpoints";
import { MacroLegend } from "@/components/MacroRing";
import { AIAnalysisResult } from "@/types";

const schema = z.object({
  age: z.coerce.number().int().min(10).max(100),
  weight: z.coerce.number().positive().max(400),
  height: z.coerce.number().positive().max(260),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  activityLevel: z.enum(["SEDENTARY", "LIGHT", "MODERATE", "ACTIVE", "VERY_ACTIVE"]),
  goal: z.enum(["LOSE_FAT", "MAINTAIN", "BUILD_MUSCLE"]),
  budget: z.coerce.number().positive().optional(),
  mealCount: z.coerce.number().int().min(1).max(6).optional(),
  allergies: z.string().optional(),
  medicalConditions: z.string().optional(),
  preferences: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

function toArray(value?: string): string[] {
  if (!value) return [];
  return value.split(",").map((v) => v.trim()).filter(Boolean);
}

export default function AICoach() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { gender: "MALE", activityLevel: "MODERATE", goal: "MAINTAIN" },
  });

  const mutation = useMutation({
    mutationFn: (data: AIAnalyzeInput) => analyzeAIRequest(data),
  });

  function onSubmit(data: FormValues) {
    const payload: AIAnalyzeInput = {
      age: data.age,
      weight: data.weight,
      height: data.height,
      gender: data.gender,
      activityLevel: data.activityLevel,
      goal: data.goal,
      budget: data.budget,
      mealCount: data.mealCount,
      allergies: toArray(data.allergies),
      medicalConditions: toArray(data.medicalConditions),
      preferences: toArray(data.preferences),
    };
    mutation.mutate(payload);
  }

  const result: AIAnalysisResult | undefined = mutation.data;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="eyebrow flex items-center justify-center gap-2">
          <Sparkles size={14} /> Coach nutritionnel IA
        </span>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mt-3">
          Une analyse pensée pour votre vie réelle
        </h1>
        <p className="opacity-70 mt-3">
          Allergies, budget, préférences : l'IA choisit le programme le plus
          adapté et explique son raisonnement.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="card flex flex-col gap-4 h-fit">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Âge</label>
              <input type="number" className="input" placeholder="30" {...register("age")} />
              {errors.age && <p className="text-xs text-coral mt-1">{errors.age.message}</p>}
            </div>
            <div>
              <label className="label">Sexe</label>
              <select className="input" {...register("gender")}>
                <option value="MALE">Homme</option>
                <option value="FEMALE">Femme</option>
                <option value="OTHER">Autre</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Poids (kg)</label>
              <input type="number" step="0.1" className="input" placeholder="70" {...register("weight")} />
              {errors.weight && <p className="text-xs text-coral mt-1">{errors.weight.message}</p>}
            </div>
            <div>
              <label className="label">Taille (cm)</label>
              <input type="number" className="input" placeholder="175" {...register("height")} />
              {errors.height && <p className="text-xs text-coral mt-1">{errors.height.message}</p>}
            </div>
          </div>

          <div>
            <label className="label">Niveau d'activité</label>
            <select className="input" {...register("activityLevel")}>
              <option value="SEDENTARY">Sédentaire</option>
              <option value="LIGHT">Légère</option>
              <option value="MODERATE">Modérée</option>
              <option value="ACTIVE">Active</option>
              <option value="VERY_ACTIVE">Très active</option>
            </select>
          </div>

          <div>
            <label className="label">Objectif</label>
            <select className="input" {...register("goal")}>
              <option value="LOSE_FAT">Perdre du gras</option>
              <option value="MAINTAIN">Maintenir</option>
              <option value="BUILD_MUSCLE">Prendre de la masse</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Budget hebdo (DH)</label>
              <input type="number" className="input" placeholder="300" {...register("budget")} />
            </div>
            <div>
              <label className="label">Repas / jour</label>
              <input type="number" className="input" placeholder="5" {...register("mealCount")} />
            </div>
          </div>

          <div>
            <label className="label">Allergies (séparées par des virgules)</label>
            <input className="input" placeholder="Gluten, lactose..." {...register("allergies")} />
          </div>

          <div>
            <label className="label">Maladies (séparées par des virgules)</label>
            <input className="input" placeholder="Diabète, hypertension..." {...register("medicalConditions")} />
          </div>

          <div>
            <label className="label">Préférences alimentaires</label>
            <input className="input" placeholder="Végétarien, halal..." {...register("preferences")} />
          </div>

          <button type="submit" disabled={mutation.isPending} className="btn-primary mt-2">
            {mutation.isPending && <Loader2 size={16} className="animate-spin" />}
            Analyser mon profil <Sparkles size={16} />
          </button>

          {mutation.isError && (
            <p className="text-sm text-coral bg-coral/10 rounded-xl px-3 py-2">
              Une erreur est survenue pendant l'analyse. Réessayez.
            </p>
          )}
        </form>

        <div>
          {result ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              <div className="card">
                <p className="eyebrow mb-1">Programme recommandé</p>
                <p className="font-display text-2xl font-semibold">
                  {result.recommendedProgram}
                </p>
                <p className="font-mono text-lg mt-1">
                  {result.recommendedCalories} kcal / jour
                </p>
              </div>

              <div className="card">
                <p className="eyebrow mb-4">Macros conseillées</p>
                <MacroLegend
                  protein={parseInt(result.protein) || 0}
                  carbs={parseInt(result.carbs) || 0}
                  fat={parseInt(result.fat) || 0}
                />
              </div>

              <div className="card">
                <p className="eyebrow mb-2">Pourquoi ce choix</p>
                <p className="text-sm opacity-80">{result.reason}</p>
              </div>

              <div className="card">
                <p className="eyebrow mb-3 flex items-center gap-2">
                  <Lightbulb size={14} /> Conseils personnalisés
                </p>
                <ul className="flex flex-col gap-2">
                  {result.tips.map((tip, i) => (
                    <li key={i} className="text-sm opacity-80 flex gap-2">
                      <span className="text-sprout-dim dark:text-sprout">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ) : (
            <div className="card flex flex-col items-center justify-center text-center py-20 opacity-60">
              <Sparkles size={32} className="mb-3" />
              <p className="text-sm">
                Remplissez le formulaire pour recevoir votre analyse personnalisée.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
