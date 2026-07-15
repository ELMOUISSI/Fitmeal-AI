import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getProgramRequest, createOrderRequest } from "@/lib/endpoints";
import { MacroRing, MacroLegend } from "@/components/MacroRing";
import { useAuth } from "@/context/AuthContext";
import { Flame, UtensilsCrossed, Clock, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const GOAL_LABELS: Record<string, string> = {
  LOSE_FAT: "Perte de gras",
  MAINTAIN: "Maintien",
  BUILD_MUSCLE: "Prise de masse",
};

export default function ProgramDetails() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [ordered, setOrdered] = useState(false);

  const { data: program, isLoading, isError } = useQuery({
    queryKey: ["program", id],
    queryFn: () => getProgramRequest(id!),
    enabled: !!id,
  });

  const orderMutation = useMutation({
    mutationFn: () => createOrderRequest(id!),
    onSuccess: () => setOrdered(true),
  });

  function handleOrder() {
    if (!user) {
      navigate("/login");
      return;
    }
    orderMutation.mutate();
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-32">
        <Loader2 className="animate-spin opacity-50" size={28} />
      </div>
    );
  }

  if (isError || !program) {
    return (
      <div className="text-center py-32 opacity-60">
        Programme introuvable.
        <div className="mt-4">
          <Link to="/programs" className="btn-secondary mx-auto w-fit">
            Retour aux programmes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Link to="/programs" className="inline-flex items-center gap-2 text-sm opacity-60 mb-8">
        <ArrowLeft size={16} /> Retour aux programmes
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div>
            <span className="eyebrow">{GOAL_LABELS[program.goal]}</span>
            <h1 className="font-display text-3xl md:text-4xl font-semibold mt-2">
              {program.name}
            </h1>
            <p className="opacity-70 mt-4">{program.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="card !p-4 text-center">
              <Flame className="mx-auto mb-2 text-citrus" size={20} />
              <p className="font-mono font-semibold">{program.calories}</p>
              <p className="text-xs opacity-60">kcal / jour</p>
            </div>
            <div className="card !p-4 text-center">
              <UtensilsCrossed className="mx-auto mb-2" size={20} />
              <p className="font-mono font-semibold">{program.mealCount}</p>
              <p className="text-xs opacity-60">repas / jour</p>
            </div>
            <div className="card !p-4 text-center">
              <Clock className="mx-auto mb-2" size={20} />
              <p className="font-mono font-semibold">{program.durationWeeks}</p>
              <p className="text-xs opacity-60">semaines</p>
            </div>
          </div>

          <div className="card">
            <p className="eyebrow mb-4">Répartition des macros</p>
            <div className="flex items-center gap-8 flex-wrap">
              <MacroRing protein={program.protein} carbs={program.carbs} fat={program.fat} />
              <MacroLegend protein={program.protein} carbs={program.carbs} fat={program.fat} />
            </div>
          </div>
        </div>

        <div className="card h-fit sticky top-24">
          <p className="font-mono text-3xl font-semibold">{program.pricePerWeek} DH</p>
          <p className="text-sm opacity-60 mb-6">par semaine</p>

          {ordered ? (
            <div className="flex flex-col items-center text-center gap-2 py-4">
              <CheckCircle2 size={32} className="text-sprout" />
              <p className="font-medium">Commande enregistrée</p>
              <p className="text-sm opacity-60">
                Retrouvez-la dans votre dashboard.
              </p>
              <Link to="/dashboard" className="btn-secondary mt-2 w-full justify-center">
                Voir mon dashboard
              </Link>
            </div>
          ) : (
            <button
              onClick={handleOrder}
              disabled={orderMutation.isPending}
              className="btn-primary w-full"
            >
              {orderMutation.isPending && <Loader2 size={16} className="animate-spin" />}
              Choisir ce programme
            </button>
          )}

          {orderMutation.isError && (
            <p className="text-xs text-coral mt-3">
              Une erreur est survenue. Réessayez.
            </p>
          )}

          <p className="text-xs opacity-50 mt-4 text-center">
            Le paiement en ligne arrive bientôt. Votre commande est enregistrée en attente.
          </p>
        </div>
      </div>
    </div>
  );
}
