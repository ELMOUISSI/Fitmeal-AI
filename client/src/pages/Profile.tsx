import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Loader2, User as UserIcon, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { updateMeRequest } from "@/lib/endpoints";

const schema = z.object({
  name: z.string().min(2).optional(),
  weight: z.coerce.number().positive().optional().or(z.literal("")),
  height: z.coerce.number().positive().optional().or(z.literal("")),
  age: z.coerce.number().int().positive().optional().or(z.literal("")),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
  activityLevel: z
    .enum(["SEDENTARY", "LIGHT", "MODERATE", "ACTIVE", "VERY_ACTIVE"])
    .optional(),
  goal: z.enum(["LOSE_FAT", "MAINTAIN", "BUILD_MUSCLE"]).optional(),
  avatarUrl: z.string().url().optional().or(z.literal("")),
  password: z.string().min(6).optional().or(z.literal("")),
});
type FormValues = z.infer<typeof schema>;

export default function Profile() {
  const { user, setUser } = useAuth();
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name,
      weight: user?.weight ?? undefined,
      height: user?.height ?? undefined,
      age: user?.age ?? undefined,
      gender: user?.gender ?? undefined,
      activityLevel: user?.activityLevel ?? undefined,
      goal: user?.goal ?? undefined,
      avatarUrl: user?.avatarUrl ?? undefined,
    },
  });

  const mutation = useMutation({
    mutationFn: (data: FormValues) => {
      const cleaned: Record<string, unknown> = { ...data };
      Object.keys(cleaned).forEach((k) => {
        if (cleaned[k] === "" || cleaned[k] === undefined) delete cleaned[k];
      });
      return updateMeRequest(cleaned);
    },
    onSuccess: (updated) => {
      setUser(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    },
  });

  function onSubmit(data: FormValues) {
    mutation.mutate(data);
  }

  if (!user) return null;

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <div className="text-center mb-10">
        <div className="mx-auto h-16 w-16 rounded-full bg-sprout/15 flex items-center justify-center mb-4">
          <UserIcon size={26} className="text-sprout-dim dark:text-sprout" />
        </div>
        <h1 className="font-display text-2xl font-semibold">Mon profil</h1>
        <p className="text-sm opacity-60 mt-1">{user.email}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="card flex flex-col gap-4">
        <div>
          <label className="label">Nom</label>
          <input className="input" {...register("name")} />
        </div>

        <div>
          <label className="label">Photo (URL)</label>
          <input className="input" placeholder="https://..." {...register("avatarUrl")} />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="label">Âge</label>
            <input type="number" className="input" {...register("age")} />
          </div>
          <div>
            <label className="label">Poids (kg)</label>
            <input type="number" step="0.1" className="input" {...register("weight")} />
          </div>
          <div>
            <label className="label">Taille (cm)</label>
            <input type="number" className="input" {...register("height")} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Sexe</label>
            <select className="input" {...register("gender")}>
              <option value="">—</option>
              <option value="MALE">Homme</option>
              <option value="FEMALE">Femme</option>
              <option value="OTHER">Autre</option>
            </select>
          </div>
          <div>
            <label className="label">Niveau d'activité</label>
            <select className="input" {...register("activityLevel")}>
              <option value="">—</option>
              <option value="SEDENTARY">Sédentaire</option>
              <option value="LIGHT">Légère</option>
              <option value="MODERATE">Modérée</option>
              <option value="ACTIVE">Active</option>
              <option value="VERY_ACTIVE">Très active</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label">Objectif</label>
          <select className="input" {...register("goal")}>
            <option value="">—</option>
            <option value="LOSE_FAT">Perdre du gras</option>
            <option value="MAINTAIN">Maintenir</option>
            <option value="BUILD_MUSCLE">Prendre de la masse</option>
          </select>
        </div>

        <hr className="border-black/5 dark:border-white/10 my-2" />

        <div>
          <label className="label">Nouveau mot de passe</label>
          <input type="password" className="input" placeholder="Laisser vide pour ne pas changer" {...register("password")} />
        </div>

        {success && (
          <p className="text-sm text-sprout-dim dark:text-sprout bg-sprout/10 rounded-xl px-3 py-2 flex items-center gap-2">
            <CheckCircle2 size={16} /> Profil mis à jour avec succès.
          </p>
        )}

        {mutation.isError && (
          <p className="text-sm text-coral bg-coral/10 rounded-xl px-3 py-2">
            Une erreur est survenue lors de la mise à jour.
          </p>
        )}

        <button type="submit" disabled={isSubmitting || mutation.isPending} className="btn-primary mt-2">
          {(isSubmitting || mutation.isPending) && <Loader2 size={16} className="animate-spin" />}
          Enregistrer les modifications
        </button>
      </form>
    </div>
  );
}
