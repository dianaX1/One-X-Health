import type { ActivityLevel, DailyTarget, Goal, MacroTarget, UserProfile } from '../types';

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

const positiveFinite = (value: number, field: string) => {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${field} must be a positive finite number.`);
  return value;
};

export function calculateBMR(user: UserProfile): number {
  const weight = positiveFinite(user.weight, 'Weight');
  const height = positiveFinite(user.height, 'Height');
  const age = positiveFinite(user.age, 'Age');
  const sexAdjustment = user.gender === 'male' ? 5 : -161;
  return Math.max(1, 10 * weight + 6.25 * height - 5 * age + sexAdjustment);
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.max(1, Math.round(positiveFinite(bmr, 'BMR') * ACTIVITY_MULTIPLIERS[activityLevel]));
}

export function calculateMacros(calories: number, weight: number): MacroTarget {
  const safeCalories = positiveFinite(calories, 'Calories');
  const safeWeight = positiveFinite(weight, 'Weight');

  const desiredProteinGrams = safeWeight * 2;
  const maxProteinGramsForBudget = (safeCalories * 0.4) / 4;
  const proteinGrams = Math.max(0, Math.round(Math.min(desiredProteinGrams, maxProteinGramsForBudget)));
  const proteinCalories = proteinGrams * 4;

  const fatCalories = Math.max(0, safeCalories * 0.25);
  const fatGrams = Math.max(0, Math.round(fatCalories / 9));

  const remainingCalories = Math.max(0, safeCalories - proteinCalories - fatCalories);
  const carbGrams = Math.max(0, Math.round(remainingCalories / 4));

  return { protein: proteinGrams, fats: fatGrams, carbs: carbGrams };
}

export function generateDailyTargets(user: UserProfile): DailyTarget {
  const bmr = calculateBMR(user);
  const tdee = calculateTDEE(bmr, user.activityLevel);
  const targetCalories = Math.max(1, Math.round(tdee + GOAL_MODIFIERS[user.goal]));
  const macros = calculateMacros(targetCalories, user.weight);

  return {
    calories: targetCalories,
    macros,
    water: 2500,
    steps: 10000,
  };
}
