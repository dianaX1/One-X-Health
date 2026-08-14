import type { Badge, DailySummary, DailyTarget, MealEntry } from '../types';

export const BADGE_DEFINITIONS: Omit<Badge, 'unlocked'>[] = [
  { id: 'first_fuel', name: 'First Fuel', description: 'Log your first meal in the system.', icon: 'Zap' },
  { id: 'protein_power', name: 'Protein Power', description: 'Log a meal containing at least 30 g of protein.', icon: 'Dumbbell' },
  { id: 'streak_3', name: 'Consistency Protocol', description: 'Maintain a goal streak for 3 consecutive days.', icon: 'Flame' },
  { id: 'streak_7', name: 'Habit Formed', description: 'Maintain a goal streak for 7 consecutive days.', icon: 'Award' },
  { id: 'perfect_day', name: 'Perfect Alignment', description: 'Finish within 50 kcal of your daily target.', icon: 'Target' },
];

const localDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const shiftDate = (date: Date, days: number) => {
  const shifted = new Date(date);
  shifted.setHours(12, 0, 0, 0);
  shifted.setDate(shifted.getDate() + days);
  return shifted;
};

export const calculateStreak = (history: DailySummary[]): number => {
  const byDate = new Map(history.map((entry) => [entry.date, entry.targetMet]));
  const today = new Date();
  today.setHours(12, 0, 0, 0);

  let cursor = byDate.has(localDateKey(today)) ? today : shiftDate(today, -1);
  let streak = 0;

  while (byDate.get(localDateKey(cursor)) === true) {
    streak += 1;
    cursor = shiftDate(cursor, -1);
  }

  return streak;
};

export const checkBadges = (currentBadges: Badge[], log: MealEntry[], targets: DailyTarget, streak: number): Badge[] => {
  let nextBadges = currentBadges;
  const todayCalories = log.reduce((total, meal) => total + meal.calories, 0);

  const unlock = (id: string) => {
    nextBadges = nextBadges.map((badge) =>
      badge.id === id && !badge.unlocked ? { ...badge, unlocked: true, unlockedDate: Date.now() } : badge,
    );
  };

  if (log.length > 0) unlock('first_fuel');
  if (log.some((meal) => meal.protein >= 30)) unlock('protein_power');
  if (streak >= 3) unlock('streak_3');
  if (streak >= 7) unlock('streak_7');
  if (log.length > 0 && Math.abs(todayCalories - targets.calories) <= 50) unlock('perfect_day');

  return nextBadges;
};
