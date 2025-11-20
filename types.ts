export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type Goal = 'lose' | 'maintain' | 'gain';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  photoUrl?: string;
}

export interface UserProfile {
  age: number;
  gender: Gender;
  height: number; // cm
  weight: number; // kg
  activityLevel: ActivityLevel;
  goal: Goal;
  name: string;
}

export interface MacroTarget {
  protein: number;
  carbs: number;
  fats: number;
}

export interface DailyTarget {
  calories: number;
  macros: MacroTarget;
  water: number; // ml
  steps: number;
}

export interface MealEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  timestamp: number;
}

export interface DailySummary {
  date: string; // ISO date string YYYY-MM-DD
  caloriesConsumed: number;
  targetMet: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name or simple string identifier
  unlocked: boolean;
  unlockedDate?: number;
}

export interface AppState {
  user: UserProfile;
  targets: DailyTarget | null;
  log: MealEntry[];
  history: DailySummary[];
  badges: Badge[];
  streak: number;
  updateUser: (user: UserProfile) => void;
  addMeal: (meal: Omit<MealEntry, 'id' | 'timestamp'>) => void;
  deleteMeal: (id: string) => void;
  calculateTargets: () => void;
}