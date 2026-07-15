interface MacroRingProps {
  protein: number;
  carbs: number;
  fat: number;
  size?: number;
}

/**
 * Élément signature de FitMeal AI : trois anneaux concentriques
 * représentant protéines / glucides / lipides, à la manière des
 * anneaux d'activité — mais appliqués à la nutrition plutôt qu'au sport.
 */
export function MacroRing({ protein, carbs, fat, size = 140 }: MacroRingProps) {
  const total = protein + carbs + fat || 1;
  const proteinPct = protein / total;
  const carbsPct = carbs / total;
  const fatPct = fat / total;

  const strokeWidth = size * 0.08;
  const gap = strokeWidth * 1.35;

  const rings = [
    { pct: proteinPct, radius: size / 2 - strokeWidth / 2, color: "stroke-violet" },
    { pct: carbsPct, radius: size / 2 - strokeWidth / 2 - gap, color: "stroke-citrus" },
    { pct: fatPct, radius: size / 2 - strokeWidth / 2 - gap * 2, color: "stroke-coral" },
  ];

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {rings.map((ring, i) => {
          const circumference = 2 * Math.PI * ring.radius;
          const dash = circumference * Math.max(ring.pct, 0.02);
          return (
            <g key={i}>
              <circle
                cx={size / 2}
                cy={size / 2}
                r={ring.radius}
                strokeWidth={strokeWidth}
                className="stroke-black/5 dark:stroke-white/10"
                fill="none"
              />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={ring.radius}
                strokeWidth={strokeWidth}
                strokeDasharray={`${dash} ${circumference}`}
                strokeLinecap="round"
                className={`${ring.color} transition-all duration-700 ease-out`}
                fill="none"
              />
            </g>
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-lg font-semibold">{total}</span>
        <span className="text-[10px] uppercase tracking-wider opacity-60">
          g total
        </span>
      </div>
    </div>
  );
}

export function MacroLegend({
  protein,
  carbs,
  fat,
}: {
  protein: number;
  carbs: number;
  fat: number;
}) {
  const items = [
    { label: "Protéines", value: protein, color: "bg-violet" },
    { label: "Glucides", value: carbs, color: "bg-citrus" },
    { label: "Lipides", value: fat, color: "bg-coral" },
  ];
  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2 text-sm">
          <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
          <span className="opacity-70">{item.label}</span>
          <span className="ml-auto font-mono font-medium">{item.value} g</span>
        </div>
      ))}
    </div>
  );
}
