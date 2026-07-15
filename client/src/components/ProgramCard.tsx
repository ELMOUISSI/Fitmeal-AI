import { Link } from "react-router-dom";
import { Flame, UtensilsCrossed, Clock, ArrowRight } from "lucide-react";
import { Program } from "@/types";
import { motion } from "framer-motion";

const GOAL_LABELS: Record<string, string> = {
  LOSE_FAT: "Perte de gras",
  MAINTAIN: "Maintien",
  BUILD_MUSCLE: "Prise de masse",
};

const GOAL_COLORS: Record<string, string> = {
  LOSE_FAT: "bg-coral/15 text-coral",
  MAINTAIN: "bg-violet/15 text-violet",
  BUILD_MUSCLE: "bg-sprout/15 text-sprout-dim dark:text-sprout",
};

export function ProgramCard({ program, index = 0 }: { program: Program; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="card flex flex-col gap-4 hover:shadow-glow transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div>
          <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${GOAL_COLORS[program.goal]}`}>
            {GOAL_LABELS[program.goal]}
          </span>
          <h3 className="font-display font-semibold text-xl mt-3">{program.name}</h3>
        </div>
        <div className="text-right">
          <div className="font-mono text-2xl font-semibold">{program.pricePerWeek}</div>
          <div className="text-xs opacity-60">DH / semaine</div>
        </div>
      </div>

      <p className="text-sm opacity-70 line-clamp-2">{program.description}</p>

      <div className="flex items-center gap-4 text-sm opacity-70">
        <span className="flex items-center gap-1.5">
          <Flame size={16} className="text-citrus" /> {program.calories} kcal
        </span>
        <span className="flex items-center gap-1.5">
          <UtensilsCrossed size={16} /> {program.mealCount} repas
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={16} /> {program.durationWeeks} sem.
        </span>
      </div>

      <Link
        to={`/programs/${program.id}`}
        className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-sprout-dim dark:text-sprout group"
      >
        Voir le programme
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
