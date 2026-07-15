export type Gender = "MALE" | "FEMALE" | "OTHER";
export type ActivityLevel =
  | "SEDENTARY"
  | "LIGHT"
  | "MODERATE"
  | "ACTIVE"
  | "VERY_ACTIVE";
export type Goal = "LOSE_FAT" | "MAINTAIN" | "BUILD_MUSCLE";
export type OrderStatus = "PENDING" | "PAID" | "CANCELLED" | "COMPLETED";

export interface User {
  id: string;
  name: string;
  email: string;
  age?: number | null;
  height?: number | null;
  weight?: number | null;
  gender?: Gender | null;
  activityLevel?: ActivityLevel | null;
  goal?: Goal | null;
  avatarUrl?: string | null;
  createdAt: string;
}

export interface Program {
  id: string;
  name: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  pricePerWeek: number;
  mealCount: number;
  durationWeeks: number;
  goal: Goal;
  imageUrl?: string | null;
}

export interface Order {
  id: string;
  userId: string;
  programId: string;
  program: Program;
  status: OrderStatus;
  price: number;
  createdAt: string;
}

export interface AIAnalysis {
  id: string;
  recommendedCalories: number;
  recommendedProgram: string;
  goal: string;
  protein?: string | null;
  carbs?: string | null;
  fat?: string | null;
  tips: string[];
  reason: string;
  createdAt: string;
}

export interface AIAnalysisResult {
  recommendedCalories: number;
  recommendedProgram: string;
  goal: string;
  protein: string;
  carbs: string;
  fat: string;
  reason: string;
  tips: string[];
}

export interface DashboardData {
  profile: {
    name: string;
    weight?: number | null;
    goal?: Goal | null;
    activityLevel?: ActivityLevel | null;
  } | null;
  activeProgram: Program | null;
  latestAnalysis: AIAnalysis | null;
  caloriesHistory: { date: string; calories: number }[];
  ordersCount: number;
  orders: Order[];
  stats: {
    totalOrders: number;
    totalAnalyses: number;
    totalSpent: number;
  };
}

export interface AuthResponse {
  user: User;
  token: string;
}
