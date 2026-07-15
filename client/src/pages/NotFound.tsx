import { Link } from "react-router-dom";
import { Sprout, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sprout/15 mb-6">
        <Sprout size={26} className="text-sprout-dim dark:text-sprout" />
      </span>
      <h1 className="font-display text-6xl font-semibold">404</h1>
      <p className="opacity-70 mt-3 max-w-sm">
        Cette page n'existe pas, ou a été déplacée. Retournez à l'accueil pour
        continuer votre plan nutritionnel.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <ArrowLeft size={18} /> Retour à l'accueil
      </Link>
    </div>
  );
}
