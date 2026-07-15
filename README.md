# 🥗 FitMeal AI

Plateforme de coaching nutritionnel qui calcule vos besoins caloriques (formule
Mifflin-St Jeor), vous recommande un programme alimentaire adapté, et affine
la recommandation grâce à une IA nutritionniste (OpenAI).

Projet **100 % local**, prêt à évoluer vers un SaaS avec abonnements et
paiement Stripe, sans refonte majeure.

---

## Stack technique

| Côté | Technologies |
|---|---|
| **Frontend** | React 19, Vite, TypeScript, Tailwind CSS, React Router, React Hook Form, Zod, TanStack Query, Framer Motion, Lucide React, Recharts |
| **Backend** | Node.js, Express, TypeScript, Prisma ORM |
| **Base de données** | PostgreSQL (Docker) |
| **Auth** | JWT + bcrypt |
| **IA** | OpenAI API (`gpt-4o-mini`), avec repli déterministe (formule Mifflin-St Jeor) si aucune clé n'est configurée |
| **Paiement** | Non intégré. Architecture prête pour Stripe (voir [Roadmap SaaS](#-roadmap-saas--stripe)) |

---

## 📁 Structure du projet

```
fitmeal-ai/
├── client/              # Frontend React + Vite
│   ├── src/
│   │   ├── pages/       # Home, Login, Register, Dashboard, Calculator...
│   │   ├── components/  # Navbar, Footer, ProgramCard, MacroRing...
│   │   ├── context/      # AuthContext, ThemeContext
│   │   ├── lib/         # api.ts, endpoints.ts, queryClient.ts
│   │   └── utils/       # calorieCalculator.ts (miroir du backend)
│   └── ...
├── server/              # Backend Express + Prisma
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── config/
│   │   └── utils/
│   └── prisma/
│       ├── schema.prisma
│       └── seed.ts
├── database/            # (réservé pour scripts SQL additionnels)
├── docs/                # (réservé pour documentation complémentaire)
├── docker-compose.yml   # PostgreSQL
├── package.json         # Scripts racine (orchestration client + serveur)
└── .env.example
```

---

## ⚙️ Installation

### Prérequis

- Node.js ≥ 18
- Docker et Docker Compose
- Une clé API OpenAI (optionnelle — un calcul de repli est utilisé sinon)

### Étapes

```bash
# 1. Cloner / se placer dans le dossier du projet
cd fitmeal-ai

# 2. Copier les variables d'environnement
cp .env.example .env
cp client/.env.example client/.env

# 3. Installer toutes les dépendances (racine + serveur + client)
npm install
npm run install:all

# 4. Démarrer PostgreSQL via Docker
npm run db

# 5. Générer le client Prisma et lancer les migrations
npm run prisma

# 6. Peupler la base avec les 10 programmes alimentaires
npm run seed

# 7. Lancer le frontend ET le backend en même temps
npm run dev
```

Le frontend est disponible sur **http://localhost:5173**
Le backend est disponible sur **http://localhost:4000** (health check: `/health`)

> 💡 Une seule commande pour tout configurer d'un coup (après avoir copié les `.env`) :
> ```bash
> npm run setup
> ```

---

## 🔑 Variables d'environnement

### Racine (`.env`)

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fitmeal?schema=public"
PORT=4000
NODE_ENV=development
CLIENT_URL="http://localhost:5173"
JWT_SECRET="change-this-super-secret-key-in-production"
JWT_EXPIRES_IN="7d"
OPENAI_API_KEY="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

### Client (`client/.env`)

```env
VITE_API_URL="http://localhost:4000/api"
```

---

## 🐳 Docker

Le fichier `docker-compose.yml` démarre uniquement PostgreSQL :

- Base : `fitmeal`
- Utilisateur : `postgres`
- Mot de passe : `postgres`
- Port : `5432`

```bash
npm run db        # démarrer
npm run db:down   # arrêter
```

---

## 🗄️ Prisma

```bash
npm run prisma:generate   # génère le client Prisma
npm run prisma:migrate    # applique les migrations (dev)
npm run prisma:studio     # ouvre Prisma Studio (interface graphique de la BDD)
```

Modèles principaux : `User`, `Program`, `Order`, `AIAnalysis`
(voir `server/prisma/schema.prisma` pour le détail complet, y compris les
champs déjà présents pour l'intégration future de Stripe :
`stripeCustomerId`, `subscriptionStatus`, `stripePaymentIntentId`, etc.)

---

## 🌱 Seed

```bash
npm run seed
```

Crée automatiquement les **10 programmes alimentaires** (1500 → 3000 kcal),
avec macros calculées et prix en DH :

| Calories | Prix / semaine | Objectif |
|---|---|---|
| 1500 kcal | 250 DH | Perte de gras |
| 1600 kcal | 260 DH | Perte de gras |
| 1700 kcal | 270 DH | Perte de gras |
| 1800 kcal | 280 DH | Maintien |
| 2000 kcal | 300 DH | Maintien |
| 2200 kcal | 320 DH | Maintien |
| 2400 kcal | 340 DH | Prise de masse |
| 2500 kcal | 350 DH | Prise de masse |
| 2700 kcal | 380 DH | Prise de masse |
| 3000 kcal | 420 DH | Prise de masse |

---

## 📜 Scripts disponibles (racine)

| Commande | Description |
|---|---|
| `npm install` | Installe les dépendances racine |
| `npm run install:all` | Installe les dépendances serveur + client |
| `npm run dev` | Lance le frontend et le backend en parallèle |
| `npm run server` | Lance uniquement le backend (mode watch) |
| `npm run client` | Lance uniquement le frontend (Vite) |
| `npm run db` | Démarre PostgreSQL (Docker) |
| `npm run db:down` | Arrête PostgreSQL |
| `npm run prisma` | Génère le client Prisma + applique les migrations |
| `npm run seed` | Peuple la base avec les programmes alimentaires |
| `npm run build` | Build de production (serveur + client) |
| `npm run setup` | Installation complète en une seule commande |

---

## 🔌 API — Endpoints

Toutes les routes sont préfixées par `/api`.

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Non | Créer un compte |
| POST | `/api/auth/login` | Non | Se connecter |
| GET | `/api/users/me` | Oui | Récupérer son profil |
| PUT | `/api/users/me` | Oui | Modifier son profil |
| GET | `/api/programs` | Non | Liste des programmes (filtres en query params) |
| GET | `/api/programs/:id` | Non | Détail d'un programme |
| POST | `/api/orders` | Oui | Créer une commande |
| GET | `/api/orders` | Oui | Liste de ses commandes |
| POST | `/api/ai/analyze` | Oui | Analyse nutritionnelle IA |
| GET | `/api/dashboard` | Oui | Données du dashboard utilisateur |

---

## 🧮 Calculateur de calories

Utilise la **formule de Mifflin-St Jeor** :

- Homme : `BMR = 10×poids(kg) + 6.25×taille(cm) − 5×âge + 5`
- Femme : `BMR = 10×poids(kg) + 6.25×taille(cm) − 5×âge − 161`

Puis :

- `TDEE = BMR × multiplicateur d'activité`
- `Calories recommandées = TDEE + ajustement selon l'objectif`
  - Perte de gras : `-500 kcal`
  - Maintien : `+0 kcal`
  - Prise de masse : `+300 kcal`

---

## 🤖 IA Nutrition

La page **Coach IA** envoie le profil complet de l'utilisateur (âge, poids,
taille, sexe, activité, objectif, budget, nombre de repas, allergies,
maladies, préférences) à l'API OpenAI (`gpt-4o-mini`), avec un prompt système
demandant une réponse strictement JSON.

Si `OPENAI_API_KEY` n'est pas configurée (ou en cas d'erreur), un **calcul de
repli déterministe** basé sur Mifflin-St Jeor est utilisé automatiquement,
afin que la fonctionnalité reste utilisable en local sans clé API.

---

## 🔐 Sécurité

- JWT pour l'authentification (expiration configurable)
- bcrypt pour le hash des mots de passe
- Helmet pour les en-têtes HTTP sécurisés
- CORS restreint à `CLIENT_URL`
- Rate limiting (général, auth, IA) via `express-rate-limit`
- Validation stricte des entrées avec Zod (frontend + backend)

---

## 💳 Roadmap SaaS & Stripe

Le schéma Prisma et les modèles d'`Order` contiennent déjà les champs
nécessaires pour brancher Stripe sans refonte :

- `User.stripeCustomerId`, `subscriptionStatus`, `subscriptionPlan`, `subscriptionRenewsAt`
- `Order.stripePaymentIntentId`, `stripeCheckoutId`

Étapes prévues pour l'intégration future :
1. Ajouter le SDK `stripe` côté serveur
2. Créer un service `stripe.service.ts` (checkout session, webhooks)
3. Ajouter une route `POST /api/payments/checkout` et `POST /api/webhooks/stripe`
4. Mettre à jour `Order.status` via le webhook `checkout.session.completed`

---

## 🚀 Développement vs Production

**Développement** : `npm run dev` (hot-reload client + serveur via `tsx watch` et Vite)

**Production** :
```bash
npm run build
npm run start --prefix server   # sert l'API compilée (dist/)
npm run preview --prefix client # prévisualise le build client
```

En production, servez le build client (`client/dist`) via un serveur statique
ou un CDN, et pointez `VITE_API_URL` vers l'URL publique de votre API.

---

## 🎨 Interface

Design premium inspiré d'Apple, Stripe et Notion : glassmorphism, mode
sombre/clair, coins arrondis, dégradés subtils, micro-animations Framer
Motion. Élément signature : anneaux de macronutriments (`MacroRing`), inspirés
des anneaux d'activité, appliqués ici à la nutrition.

---

Fait avec 🥑 par l'équipe FitMeal AI.
