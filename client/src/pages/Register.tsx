import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Loader2, Sprout } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const schema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "6 caractères minimum"),
});
type FormValues = z.infer<typeof schema>;

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    try {
      await registerUser(data.name, data.email, data.password);
      navigate("/calculator");
    } catch (err: any) {
      setServerError(
        err?.response?.data?.message || "Une erreur est survenue."
      );
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16">
      <div className="card w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sprout text-ink mb-4">
            <Sprout size={22} strokeWidth={2.5} />
          </span>
          <h1 className="font-display text-2xl font-semibold">Créer un compte</h1>
          <p className="text-sm opacity-60 mt-1">
            Commencez votre plan nutritionnel en 2 minutes
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <label className="label">Nom complet</label>
            <input
              type="text"
              className="input"
              placeholder="Votre nom"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-coral mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              placeholder="vous@exemple.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-coral mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="label">Mot de passe</label>
            <input
              type="password"
              className="input"
              placeholder="••••••••"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-xs text-coral mt-1">{errors.password.message}</p>
            )}
          </div>

          {serverError && (
            <p className="text-sm text-coral bg-coral/10 rounded-xl px-3 py-2">
              {serverError}
            </p>
          )}

          <button type="submit" disabled={isSubmitting} className="btn-primary mt-2">
            {isSubmitting && <Loader2 size={16} className="animate-spin" />}
            Créer mon compte
          </button>
        </form>

        <p className="text-center text-sm opacity-70 mt-6">
          Déjà un compte ?{" "}
          <Link to="/login" className="text-sprout-dim dark:text-sprout font-medium">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
