import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal } from "lucide-react";
import { getProgramsRequest, ProgramFilters } from "@/lib/endpoints";
import { ProgramCard } from "@/components/ProgramCard";
import { Goal } from "@/types";

const GOAL_OPTIONS: { value: Goal | ""; label: string }[] = [
  { value: "", label: "Tous les objectifs" },
  { value: "LOSE_FAT", label: "Perte de gras" },
  { value: "MAINTAIN", label: "Maintien" },
  { value: "BUILD_MUSCLE", label: "Prise de masse" },
];

export default function Programs() {
  const [filters, setFilters] = useState<ProgramFilters>({});
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const { data: programs, isLoading, isError } = useQuery({
    queryKey: ["programs", filters, search],
    queryFn: () => getProgramsRequest({ ...filters, search: search || undefined }),
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="eyebrow">Programmes alimentaires</span>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mt-3">
          Choisissez votre palier calorique
        </h1>
        <p className="opacity-70 mt-3">
          10 programmes de 1500 à 3000 kcal, chacun avec des macros et un
          nombre de repas calibrés pour votre objectif.
        </p>
      </div>

      <div className="card mb-10 !p-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              className="input !pl-10"
              placeholder="Rechercher un programme..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters((v) => !v)}
            className="btn-secondary !px-4 !py-2.5 text-sm"
          >
            <SlidersHorizontal size={16} /> Filtres
          </button>
        </div>

        {showFilters && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-4 pt-4 border-t border-black/5 dark:border-white/10">
            <div>
              <label className="label">Objectif</label>
              <select
                className="input"
                value={filters.goal || ""}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, goal: (e.target.value || undefined) as Goal | undefined }))
                }
              >
                {GOAL_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Calories min</label>
              <input
                type="number"
                className="input"
                placeholder="1500"
                onChange={(e) =>
                  setFilters((f) => ({ ...f, minCalories: e.target.value ? Number(e.target.value) : undefined }))
                }
              />
            </div>
            <div>
              <label className="label">Calories max</label>
              <input
                type="number"
                className="input"
                placeholder="3000"
                onChange={(e) =>
                  setFilters((f) => ({ ...f, maxCalories: e.target.value ? Number(e.target.value) : undefined }))
                }
              />
            </div>
            <div>
              <label className="label">Prix max (DH)</label>
              <input
                type="number"
                className="input"
                placeholder="420"
                onChange={(e) =>
                  setFilters((f) => ({ ...f, maxPrice: e.target.value ? Number(e.target.value) : undefined }))
                }
              />
            </div>
            <div>
              <label className="label">Repas / jour</label>
              <select
                className="input"
                onChange={(e) =>
                  setFilters((f) => ({ ...f, mealCount: e.target.value ? Number(e.target.value) : undefined }))
                }
              >
                <option value="">Tous</option>
                <option value="4">4 repas</option>
                <option value="5">5 repas</option>
                <option value="6">6 repas</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {isLoading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card h-56 animate-pulse opacity-40" />
          ))}
        </div>
      )}

      {isError && (
        <p className="text-center opacity-60 py-16">
          Impossible de charger les programmes. Vérifiez que le serveur backend est démarré.
        </p>
      )}

      {programs && programs.length === 0 && (
        <p className="text-center opacity-60 py-16">
          Aucun programme ne correspond à ces filtres.
        </p>
      )}

      {programs && programs.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p, i) => (
            <ProgramCard key={p.id} program={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
