import { api } from "./api";
import {
  AuthResponse,
  User,
  Program,
  Order,
  AIAnalysisResult,
  DashboardData,
  Goal,
  Gender,
  ActivityLevel,
} from "@/types";

// --- Auth ---
export const registerRequest = (data: {
  name: string;
  email: string;
  password: string;
}) => api.post<AuthResponse>("/auth/register", data).then((r) => r.data);

export const loginRequest = (data: { email: string; password: string }) =>
  api.post<AuthResponse>("/auth/login", data).then((r) => r.data);

// --- User ---
export const getMeRequest = () => api.get<User>("/users/me").then((r) => r.data);

export const updateMeRequest = (data: Partial<User> & { password?: string }) =>
  api.put<User>("/users/me", data).then((r) => r.data);

// --- Programs ---
export interface ProgramFilters {
  minCalories?: number;
  maxCalories?: number;
  minPrice?: number;
  maxPrice?: number;
  goal?: Goal;
  mealCount?: number;
  duration?: number;
  search?: string;
}

export const getProgramsRequest = (filters: ProgramFilters = {}) =>
  api
    .get<Program[]>("/programs", { params: filters })
    .then((r) => r.data);

export const getProgramRequest = (id: string) =>
  api.get<Program>(`/programs/${id}`).then((r) => r.data);

// --- Orders ---
export const createOrderRequest = (programId: string) =>
  api.post<Order>("/orders", { programId }).then((r) => r.data);

export const getOrdersRequest = () =>
  api.get<Order[]>("/orders").then((r) => r.data);

// --- AI ---
export interface AIAnalyzeInput {
  age: number;
  weight: number;
  height: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: Goal;
  budget?: number;
  mealCount?: number;
  allergies?: string[];
  medicalConditions?: string[];
  preferences?: string[];
}

export const analyzeAIRequest = (data: AIAnalyzeInput) =>
  api.post<AIAnalysisResult>("/ai/analyze", data).then((r) => r.data);

// --- Dashboard ---
export const getDashboardRequest = () =>
  api.get<DashboardData>("/dashboard").then((r) => r.data);
