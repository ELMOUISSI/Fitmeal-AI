import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Sun, Moon, Sprout, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

const NAV_LINKS = [
  { to: "/programs", label: "Programmes" },
  { to: "/calculator", label: "Calculateur" },
  { to: "/ai-coach", label: "Coach IA" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sprout text-ink">
            <Sprout size={18} strokeWidth={2.5} />
          </span>
          FitMeal <span className="text-sprout-dim dark:text-sprout">AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-sprout-dim dark:text-sprout" : "opacity-70 hover:opacity-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Changer de thème"
            className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <>
              <Link to="/dashboard" className="btn-secondary !px-4 !py-2 text-sm">
                Dashboard
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                aria-label="Se déconnecter"
                className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium opacity-70 hover:opacity-100 px-3">
                Connexion
              </Link>
              <Link to="/register" className="btn-primary !px-4 !py-2 text-sm">
                Commencer
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass border-t border-black/5 dark:border-white/10 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="text-sm font-medium opacity-80"
            >
              {link.label}
            </NavLink>
          ))}
          <hr className="border-black/5 dark:border-white/10" />
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} className="btn-primary text-sm">
                Dashboard
              </Link>
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                  navigate("/");
                }}
                className="btn-secondary text-sm"
              >
                Se déconnecter
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary text-sm">
                Connexion
              </Link>
              <Link to="/register" onClick={() => setOpen(false)} className="btn-primary text-sm">
                Commencer
              </Link>
            </>
          )}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 text-sm opacity-70"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            {theme === "dark" ? "Mode clair" : "Mode sombre"}
          </button>
        </div>
      )}
    </header>
  );
}
