import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";

type OrderWithProgram = Prisma.OrderGetPayload<{ include: { program: true } }>;
type AIAnalysisRow = Prisma.AIAnalysisGetPayload<{}>;

export async function getDashboardData(userId: string) {
  const [user, orders, analyses] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId } }),
    prisma.order.findMany({
      where: { userId },
      include: { program: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.aIAnalysis.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  const activeOrder = orders.find(
    (o: OrderWithProgram) => o.status === "PAID" || o.status === "COMPLETED"
  );
  const latestAnalysis = analyses[0] ?? null;

  // Historique des calories recommandées (pour graphique de progression)
  const caloriesHistory = analyses
    .slice()
    .reverse()
    .map((a: AIAnalysisRow) => ({
      date: a.createdAt,
      calories: a.recommendedCalories,
    }));

  return {
    profile: user
      ? {
          name: user.name,
          weight: user.weight,
          goal: user.goal,
          activityLevel: user.activityLevel,
        }
      : null,
    activeProgram: activeOrder?.program ?? null,
    latestAnalysis,
    caloriesHistory,
    ordersCount: orders.length,
    orders,
    stats: {
      totalOrders: orders.length,
      totalAnalyses: analyses.length,
      totalSpent: orders
        .filter((o: OrderWithProgram) => o.status === "PAID" || o.status === "COMPLETED")
        .reduce((sum: number, o: OrderWithProgram) => sum + o.price, 0),
    },
  };
}
