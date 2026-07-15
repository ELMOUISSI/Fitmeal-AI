import { PrismaClient } from "@prisma/client";
import { isProd } from "./env";

// Évite de multiplier les connexions en mode dev (hot-reload)
declare global {
  // eslint-disable-next-line no-var
  var __prisma__: PrismaClient | undefined;
}

export const prisma =
  global.__prisma__ ||
  new PrismaClient({
    log: isProd ? ["error"] : ["query", "error", "warn"],
  });

if (!isProd) global.__prisma__ = prisma;
