import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { MacroRing, MacroLegend } from "@/components/MacroRing";
import { calculateNutrition } from "@/utils/calorieCalculator";
import { Calculator, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const schema = z.object({
  name: z.string().min(1, "Requis"),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  age: z.coerce.number().int().min(10).max(100),
  weightKg: z.coerce.number().positive().max(400),
  heightCm: z.coerce.number().positive().max(260),
  activityLevel: z.enum([
    "SEDENTARY",
    "LIGHT",
    "MODERATE",
    "ACTIVE",
    "VERY_ACTIVE",
  ]),
  goal: z.enum(["LOSE_FAT", "MAINTAIN", "BUILD_MUSCLE"]),
});
type FormValues = z.infer<typeof schema>;

const ACTIVITY_OPTIONS = [
  { value: "SEDENTARY", label: "Sédentaire (peu ou pas de sport)" },
  { value: "LIGHT", label: "Légère (1-3 jours / semaine)" },
  { value: "MODERATE", label: "Modérée (3-5 jours / semaine)" },
  { value: "ACTIVE", label: "Active (6-7 jours / semaine)" },
  { value: "VERY_ACTIVE", label: "Très active (sport + travail physique)" },
];

const GOAL_OPTIONS = [
  { value: "LOSE_FAT", label: "Perdre du gras" },
  { value: "MAINTAIN", label: "Maintenir" },
  { value: "BUILD_MUSCLE", label: "Prendre de la masse" },
];

export default function CalorieCalculator() {
  const [result, setResult] = useState<ReturnType<typeof calculateNutrition> | null>(null);
  const [userName, setUserName] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      gender: "MALE",
      activityLevel: "MODERATE",
      goal: "MAINTAIN",
    },
  });

  function onSubmit(data: FormValues) {
    const calc = calculateNutrition(data);
    setResult(calc);
    setUserName(data.name);
  }

  const chartData = result
    ? [
        { name: "BMR", value: result.bmr },
        { name: "TDEE", value: result.tdee },
        { name: "Recommandé", value: result.recommendedCalories },
      ]
    : [];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="eyebrow">Calculateur Mifflin-St Jeor</span>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mt-3">
          Découvrez vos vrais besoins caloriques
        </h1>
        <p className="opacity-70 mt-3">
          Renseignez votre profil pour obtenir votre métabolisme de base, votre
          dépense énergétique totale et les macros recommandées.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="card flex flex-col gap-4 h-fit">
          <div className="flex items-center gap-2 mb-2">
            <Calculator size={20} className="text-sprout-dim dark:text-sprout" />
            <h2 className="font-display font-semibold text-lg">Votre profil</h2>
          </div>

          <div>
            <label className="label">Nom</label>
            <input className="input" placeholder="Votre nom" {...register("name")} />
            {errors.name && <p className="text-xs text-coral mt-1">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Sexe</label>
              <select className="input" {...register("gender")}>
                <option value="MALE">Homme</option>
                <option value="FEMALE">Femme</option>
                <option value="OTHER">Autre</option>
              </select>
            </div>
            <div>
              <label className="label">Âge</label>
              <input type="number" className="input" placeholder="30" {...register("age")} />
              {errors.age && <p className="text-xs text-coral mt-1">{errors.age.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Poids (kg)</label>
              <input type="number" step="0.1" className="input" placeholder="70" {...register("weightKg")} />
              {errors.weightKg && <p className="text-xs text-coral mt-1">{errors.weightKg.message}</p>}
            </div>
            <div>
              <label className="label">Taille (cm)</label>
              <input type="number" className="input" placeholder="175" {...register("heightCm")} />
              {errors.heightCm && <p className="text-xs text-coral mt-1">{errors.heightCm.message}</p>}
            </div>
          </div>

          <div>
            <label className="label">Niveau d'activité</label>
            <select className="input" {...register("activityLevel")}>
              {ACTIVITY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Objectif</label>
            <select className="input" {...register("goal")}>
              {GOAL_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary mt-2">
            Calculer mes calories <ArrowRight size={18} />
          </button>
        </form>

        <div className="flex flex-col gap-6">
          {result ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6"
            >
              <div className="card">
                <p className="eyebrow mb-1">Résultat pour {userName}</p>
                <p className="font-display text-4xl font-semibold">
                  {result.recommendedCalories} <span className="text-lg opacity-60">kcal / jour</span>
                </p>
                <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                  <div>
                    <p className="opacity-60">Métabolisme de base (BMR)</p>
                    <p className="font-mono font-semibold text-lg">{result.bmr} kcal</p>
                  </div>
                  <div>
                    <p className="opacity-60">Dépense totale (TDEE)</p>
                    <p className="font-mono font-semibold text-lg">{result.tdee} kcal</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <p className="eyebrow mb-4">Répartition des macros</p>
                <div className="flex items-center gap-8 flex-wrap">
                  <MacroRing protein={result.macros.protein} carbs={result.macros.carbs} fat={result.macros.fat} />
                  <MacroLegend protein={result.macros.protein} carbs={result.macros.carbs} fat={result.macros.fat} />
                </div>
              </div>

              <div className="card">
                <p className="eyebrow mb-4">Vue d'ensemble</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-black/5 dark:stroke-white/10" />
                    <XAxis dataKey="name" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: "none", fontSize: 13 }}
                    />
                    <Bar dataKey="value" fill="#2BD4A0" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <Link to="/programs" className="btn-secondary justify-center">
                Voir les programmes adaptés <ArrowRight size={16} />
              </Link>
            </motion.div>
          ) : (
            <div className="card flex flex-col items-center justify-center text-center py-20 opacity-60">
              <Calculator size={32} className="mb-3" />
              <p className="text-sm">
                Remplissez le formulaire pour voir votre analyse apparaître ici.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
