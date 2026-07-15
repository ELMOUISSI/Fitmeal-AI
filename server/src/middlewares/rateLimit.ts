import rateLimit from "express-rate-limit";

// Limite générale de l'API
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Trop de requêtes, réessayez plus tard." },
});

// Limite plus stricte pour l'authentification (anti brute-force)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Trop de tentatives de connexion. Réessayez plus tard." },
});

// Limite pour les appels IA (coûteux)
export const aiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 heure
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Limite d'analyses IA atteinte pour cette heure." },
});
