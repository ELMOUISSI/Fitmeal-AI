import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  Sparkles,
  UtensilsCrossed,
  LineChart,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { MacroRing, MacroLegend } from "@/components/MacroRing";

const FEATURES = [
  {
    icon: Calculator,
    title: "Calcul scientifique",
    description:
      "La formule Mifflin-St Jeor détermine votre métabolisme de base et vos besoins réels, pas une moyenne générique.",
  },
  {
    icon: Sparkles,
    title: "IA nutritionniste",
    description:
      "Décrivez votre profil, vos allergies et votre budget : l'IA choisit le programme le plus adapté et explique pourquoi.",
  },
  {
    icon: UtensilsCrossed,
    title: "10 programmes prêts",
    description:
      "De 1500 à 3000 kcal, chaque programme est calibré avec des macros précises et un nombre de repas adapté.",
  },
  {
    icon: LineChart,
    title: "Suivi de progression",
    description:
      "Un dashboard clair pour suivre votre poids, vos calories et l'historique de vos analyses IA.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Renseignez votre profil",
    description: "Âge, poids, taille, niveau d'activité et objectif.",
  },
  {
    step: "02",
    title: "Recevez votre calcul",
    description: "BMR, TDEE et calories recommandées, en quelques secondes.",
  },
  {
    step: "03",
    title: "Laissez l'IA affiner",
    description: "Allergies, budget, préférences : l'IA choisit votre programme.",
  },
  {
    step: "04",
    title: "Suivez votre évolution",
    description: "Dashboard, historique et ajustements dans le temps.",
  },
];

const TESTIMONIALS = [
  {
    name: "Sanae B.",
    role: "Perte de gras — 3 mois",
    quote:
      "Le calcul de calories était enfin cohérent avec ce que je ressentais. J'ai perdu 6 kg sans frustration.",
  },
  {
    name: "Youssef K.",
    role: "Prise de masse — 5 mois",
    quote:
      "Le coach IA a ajusté mon programme après mon opération du genou. Précis et rassurant.",
  },
  {
    name: "Imane T.",
    role: "Maintien — 8 mois",
    quote:
      "L'interface est simple, les repas sont livrés à temps, et le dashboard me motive à continuer.",
  },
];

const FAQS = [
  {
    q: "Comment sont calculées mes calories ?",
    a: "Nous utilisons la formule de Mifflin-St Jeor, reconnue comme l'une des plus précises pour estimer le métabolisme de base, ajustée ensuite selon votre niveau d'activité et votre objectif.",
  },
  {
    q: "Puis-je changer de programme en cours de route ?",
    a: "Oui, vous pouvez relancer une analyse IA ou choisir manuellement un autre programme à tout moment depuis votre dashboard.",
  },
  {
    q: "Mes allergies et préférences sont-elles prises en compte ?",
    a: "Le Coach IA les intègre directement dans son analyse pour recommander un programme réellement compatible avec votre situation.",
  },
  {
    q: "Puis-je payer en ligne ?",
    a: "Le paiement en ligne (Stripe) arrive prochainement. Pour l'instant, les commandes sont enregistrées et finalisées manuellement.",
  },
];

export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <HowItWorks />
      <ProgramsPreview />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-sprout/20 blur-3xl" />
      <div className="absolute top-40 -left-40 h-96 w-96 rounded-full bg-violet/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Nutrition · Science · IA</span>
          <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] mt-4">
            Vos calories,
            <br />
            calculées comme
            <br />
            <span className="text-sprout-dim dark:text-sprout">un vrai plan.</span>
          </h1>
          <p className="mt-6 text-lg opacity-70 max-w-md">
            FitMeal AI calcule votre métabolisme, recommande un programme
            alimentaire précis, et laisse une IA nutritionniste affiner les
            détails selon votre vie réelle.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/calculator" className="btn-primary">
              Calculer mes calories <ArrowRight size={18} />
            </Link>
            <Link to="/programs" className="btn-secondary">
              Voir les programmes
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="card flex flex-col items-center gap-6"
        >
          <div className="w-full flex items-center justify-between">
            <div>
              <span className="eyebrow">Exemple d'analyse</span>
              <p className="font-display text-2xl font-semibold mt-1">1800 kcal</p>
              <p className="text-sm opacity-60">Objectif : Perte de gras</p>
            </div>
            <MacroRing protein={150} carbs={170} fat={55} size={110} />
          </div>
          <div className="w-full">
            <MacroLegend protein={150} carbs={170} fat={55} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center max-w-xl mx-auto mb-14">
        <span className="eyebrow">Pourquoi FitMeal AI</span>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mt-3">
          Une approche précise, pas générique
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card"
          >
            <div className="h-11 w-11 rounded-2xl bg-sprout/15 flex items-center justify-center mb-4">
              <f.icon size={20} className="text-sprout-dim dark:text-sprout" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
            <p className="text-sm opacity-70">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-black/[0.02] dark:bg-white/[0.03] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="eyebrow">Le parcours</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mt-3">
            Comment ça marche
          </h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <span className="font-mono text-sm text-sprout-dim dark:text-sprout">{s.step}</span>
              <h3 className="font-display font-semibold text-lg mt-2 mb-2">{s.title}</h3>
              <p className="text-sm opacity-70">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramsPreview() {
  const prices = [1500, 1800, 2200, 2700];
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <span className="eyebrow">Nos programmes</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mt-3">
            10 paliers, un pour chaque objectif
          </h2>
        </div>
        <Link to="/programs" className="btn-secondary">
          Tous les programmes <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {prices.map((cal, i) => (
          <motion.div
            key={cal}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card text-center"
          >
            <Flame />
            <p className="font-display text-2xl font-semibold mt-2">{cal} kcal</p>
            <p className="text-sm opacity-60 mt-1">à partir de programmes calibrés</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Flame() {
  return (
    <div className="mx-auto h-10 w-10 rounded-full bg-citrus/15 flex items-center justify-center">
      <span className="text-citrus font-display font-semibold">kcal</span>
    </div>
  );
}

function Testimonials() {
  return (
    <section className="bg-black/[0.02] dark:bg-white/[0.03] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="eyebrow">Témoignages</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mt-3">
            Ils ont ajusté leur nutrition
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card"
            >
              <p className="text-sm opacity-80 mb-4">"{t.quote}"</p>
              <p className="font-medium text-sm">{t.name}</p>
              <p className="text-xs opacity-60">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <div className="text-center mb-14">
        <span className="eyebrow">FAQ</span>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mt-3">
          Questions fréquentes
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        {FAQS.map((item, i) => (
          <div key={item.q} className="card !p-0 overflow-hidden">
            <button
              className="w-full flex items-center justify-between px-6 py-4 text-left font-medium"
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <ChevronDown
                size={18}
                className={`transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            {open === i && (
              <div className="px-6 pb-4 text-sm opacity-70">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <div className="card text-center py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sprout/10 via-transparent to-violet/10" />
        <div className="relative">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Prêt à calculer vos vrais besoins ?
          </h2>
          <p className="opacity-70 mb-8 max-w-md mx-auto">
            Gratuit, en moins de 2 minutes, sans engagement.
          </p>
          <Link to="/register" className="btn-primary mx-auto w-fit">
            Créer mon compte <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
