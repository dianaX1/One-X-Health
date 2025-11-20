import { UserProfile, DailyTarget, MacroTarget, ActivityLevel, Goal } from '../types';

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export const GOAL_MODIFIERS: Record<Goal, number> = {
  lose: -500,
  maintain: 0,
  gain: 300,
};

export function calculateBMR(user: UserProfile): number {
  // Mifflin-St Jeor Equation
  const s = user.gender === 'male' ? 5 : -161;
  return 10 * user.weight + 6.25 * user.height - 5 * user.age + s;
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

export function calculateMacros(calories: number, weight: number, goal: Goal): MacroTarget {
  // Protein: ~2.0g per kg of bodyweight (standard for fitness/health maintenance)
  // Fats: ~0.9g per kg or roughly 25-30% of calories. Let's use % for balance.
  // Carbs: Remainder.

  // 1g Protein = 4 kcal
  // 1g Fat = 9 kcal
  // 1g Carb = 4 kcal

  const proteinGrams = Math.round(weight * 2.0);
  const proteinCals = proteinGrams * 4;

  const fatCals = Math.round(calories * 0.25); // 25% from fats
  const fatGrams = Math.round(fatCals / 9);

  const remainingCals = calories - proteinCals - fatCals;
  const carbGrams = Math.max(0, Math.round(remainingCals / 4));

  return {
    protein: proteinGrams,
    fats: fatGrams,
    carbs: carbGrams,
  };
}

export function generateDailyTargets(user: UserProfile): DailyTarget {
  const bmr = calculateBMR(user);
  const tdee = calculateTDEE(bmr, user.activityLevel);
  const targetCalories = tdee + GOAL_MODIFIERS[user.goal];
  const macros = calculateMacros(targetCalories, user.weight, user.goal);

  return {
    calories: targetCalories,
    macros,
    water: 2500, // Default 2.5L
    steps: 10000, // Default 10k
  };
}
