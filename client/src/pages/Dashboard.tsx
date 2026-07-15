import { useQuery } from "@tanstack/react-query";
import { getDashboardRequest } from "@/lib/endpoints";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Loader2, Package, Sparkles, Wallet, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const GOAL_LABELS: Record<string, string> = {
  LOSE_FAT: "Perte de gras",
  MAINTAIN: "Maintien",
  BUILD_MUSCLE: "Prise de masse",
};

export default function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboardRequest,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-32">
        <Loader2 className="animate-spin opacity-50" size={28} />
      </div>
    );
  }

  if (!data) return null;

  const chartData = data.caloriesHistory.map((h) => ({
    date: new Date(h.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" }),
    calories: h.calories,
  }));

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10">
        <span className="eyebrow">Dashboard</span>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mt-2">
          Bonjour {data.profile?.name?.split(" ")[0] || ""} 👋
        </h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard
          icon={Target}
          label="Objectif"
          value={data.profile?.goal ? GOAL_LABELS[data.profile.goal] : "Non défini"}
        />
        <StatCard
          icon={Wallet}
          label="Poids actuel"
          value={data.profile?.weight ? `${data.profile.weight} kg` : "—"}
        />
        <StatCard icon={Package} label="Commandes" value={String(data.stats.totalOrders)} />
        <StatCard icon={Sparkles} label="Analyses IA" value={String(data.stats.totalAnalyses)} />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <p className="eyebrow mb-4">Historique des calories recommandées</p>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-black/5 dark:stroke-white/10" />
                  <XAxis dataKey="date" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 13 }} />
                  <Line type="monotone" dataKey="calories" stroke="#2BD4A0" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center py-16 opacity-60 text-sm">
                Aucune analyse IA pour le moment.{" "}
                <Link to="/ai-coach" className="text-sprout-dim dark:text-sprout font-medium">
                  Faire une analyse
                </Link>
              </div>
            )}
          </motion.div>

          <div className="card">
            <p className="eyebrow mb-4">Mes commandes</p>
            {data.orders.length === 0 ? (
              <div className="text-center py-10 opacity-60 text-sm">
                Aucune commande pour le moment.{" "}
                <Link to="/programs" className="text-sprout-dim dark:text-sprout font-medium">
                  Voir les programmes
                </Link>
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-black/5 dark:divide-white/10">
                {data.orders.map((order) => (
                  <div key={order.id} className="py-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{order.program.name}</p>
                      <p className="text-xs opacity-60">
                        {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-semibold">{order.price} DH</p>
                      <StatusBadge status={order.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="card">
            <p className="eyebrow mb-3">Programme actif</p>
            {data.activeProgram ? (
              <>
                <p className="font-display font-semibold text-lg">{data.activeProgram.name}</p>
                <p className="text-sm opacity-60 mt-1">{data.activeProgram.calories} kcal / jour</p>
                <Link to={`/programs/${data.activeProgram.id}`} className="btn-secondary w-full justify-center mt-4 text-sm">
                  Voir le détail
                </Link>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-sm opacity-60 mb-4">Aucun programme actif</p>
                <Link to="/programs" className="btn-primary w-full justify-center text-sm">
                  Choisir un programme
                </Link>
              </div>
            )}
          </div>

          <div className="card">
            <p className="eyebrow mb-3">Dernière analyse IA</p>
            {data.latestAnalysis ? (
              <>
                <p className="font-display font-semibold">{data.latestAnalysis.recommendedProgram}</p>
                <p className="text-sm opacity-60 mt-1">{data.latestAnalysis.recommendedCalories} kcal</p>
                <p className="text-xs opacity-50 mt-2">
                  {new Date(data.latestAnalysis.createdAt).toLocaleDateString("fr-FR")}
                </p>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-sm opacity-60 mb-4">Aucune analyse pour le moment</p>
                <Link to="/ai-coach" className="btn-primary w-full justify-center text-sm">
                  Lancer une analyse
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="card !p-5">
      <div className="h-9 w-9 rounded-xl bg-sprout/15 flex items-center justify-center mb-3">
        <Icon size={16} className="text-sprout-dim dark:text-sprout" />
      </div>
      <p className="text-xs opacity-60">{label}</p>
      <p className="font-display font-semibold text-lg mt-0.5">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    PENDING: "bg-citrus/15 text-citrus",
    PAID: "bg-sprout/15 text-sprout-dim dark:text-sprout",
    COMPLETED: "bg-violet/15 text-violet",
    CANCELLED: "bg-coral/15 text-coral",
  };
  const labels: Record<string, string> = {
    PENDING: "En attente",
    PAID: "Payée",
    COMPLETED: "Terminée",
    CANCELLED: "Annulée",
  };
  return (
    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${map[status]}`}>
      {labels[status]}
    </span>
  );
}
