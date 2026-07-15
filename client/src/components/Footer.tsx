import { Link } from "react-router-dom";
import { Sprout, Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display font-semibold text-lg mb-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sprout text-ink">
              <Sprout size={18} strokeWidth={2.5} />
            </span>
            FitMeal AI
          </div>
          <p className="text-sm opacity-60 max-w-xs">
            La nutrition sur-mesure, calculée par la science et affinée par
            l'intelligence artificielle.
          </p>
        </div>

        <div>
          <h4 className="eyebrow mb-3">Produit</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><Link to="/programs">Programmes</Link></li>
            <li><Link to="/calculator">Calculateur de calories</Link></li>
            <li><Link to="/ai-coach">Coach IA</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-3">Compte</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><Link to="/login">Connexion</Link></li>
            <li><Link to="/register">Créer un compte</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-3">Suivez-nous</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10"><Instagram size={18} /></a>
            <a href="#" aria-label="Twitter" className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10"><Twitter size={18} /></a>
            <a href="#" aria-label="Facebook" className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10"><Facebook size={18} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-black/5 dark:border-white/10 py-6 text-center text-xs opacity-50">
        © {new Date().getFullYear()} FitMeal AI. Tous droits réservés.
      </div>
    </footer>
  );
}
