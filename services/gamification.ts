import { Badge, MealEntry, DailyTarget, DailySummary } from '../types';

export const BADGE_DEFINITIONS: Omit<Badge, 'unlocked'>[] = [
  {
    id: 'first_fuel',
    name: 'First Fuel',
    description: 'Log your first meal in the system.',
    icon: 'Zap'
  },
  {
    id: 'protein_power',
    name: 'Protein Power',
    description: 'Consume over 30g of protein in a single meal.',
    icon: 'Dumbbell'
  },
  {
    id: 'streak_3',
    name: 'Consistency Protocol',
    description: 'Maintain a goal streak for 3 consecutive days.',
    icon: 'Flame'
  },
  {
    id: 'streak_7',
    name: 'Habit Formed',
    description: 'Maintain a goal streak for 7 consecutive days.',
    icon: 'Award'
  },
  {
    id: 'perfect_day',
    name: 'Perfect Alignment',
    description: 'Hit your calorie target within +/- 50 kcal.',
    icon: 'Target'
  }
];

export const calculateStreak = (history: DailySummary[]): number => {
  // Sort history by date descending
  const sorted = [...history].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  let streak = 0;
  const today = new Date().toISOString().split('T')[0];
  
  // Check if today is in history and met (if strictly calculating purely past days, skip today)
  // For this app, let's count "current active streak"
  
  // Simple logic: iterate backwards from most recent entry
  // If there is a gap in dates greater than 1 day, streak breaks
  
  if (sorted.length === 0) return 0;

  // Find if the most recent entry is today or yesterday
  const lastEntry = sorted[0];
  const lastDate = new Date(lastEntry.date);
  const todayDate = new Date(today);
  const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

  if (diffDays > 1) return 0; // Streak broken if last entry was more than 1 day ago

  for (const day of sorted) {
    if (day.targetMet) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

export const checkBadges = (
  currentBadges: Badge[],
  log: MealEntry[],
  targets: DailyTarget,
  streak: number
): Badge[] => {
  let newBadges = [...currentBadges];
  const todayCals = log.reduce((acc, curr) => acc + curr.calories, 0);

  const unlock = (id: string) => {
    newBadges = newBadges.map(b => 
      b.id === id && !b.unlocked 
        ? { ...b, unlocked: true, unlockedDate: Date.now() } 
        : b
    );
  };

  // 1. First Fuel
  if (log.length > 0) unlock('first_fuel');

  // 2. Protein Power
  if (log.some(m => m.protein >= 30)) unlock('protein_power');

  // 3. Streaks
  if (streak >= 3) unlock('streak_3');
  if (streak >= 7) unlock('streak_7');

  // 4. Perfect Day (Checks if today is within range, assuming day is "done" - this is dynamic)
  // We check if they are within a tight range currently
  const diff = Math.abs(todayCals - targets.calories);
  if (log.length > 0 && diff <= 50) unlock('perfect_day');

  return newBadges;
};