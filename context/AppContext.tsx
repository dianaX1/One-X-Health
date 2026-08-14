import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AppState, Badge, DailySummary, MealEntry, UserProfile } from '../types';
import { BADGE_DEFINITIONS, calculateStreak, checkBadges } from '../services/gamification';
import { generateDailyTargets } from '../services/nutritionLogic';
import { useAuth } from './AuthContext';

const defaultUser: UserProfile = {
  name: 'Guest',
  age: 30,
  gender: 'male',
  height: 175,
  weight: 75,
  activityLevel: 'moderate',
  goal: 'maintain',
};

interface PersistedData {
  version: 1;
  user: UserProfile;
  log: MealEntry[];
  logDate: string;
  history: DailySummary[];
  badges: Badge[];
}

const AppContext = createContext<AppState | undefined>(undefined);
const freshBadges = () => BADGE_DEFINITIONS.map((badge) => ({ ...badge, unlocked: false }));

const localDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const readPersistedData = (key: string): PersistedData | null => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedData>;
    if (!parsed.user || !Array.isArray(parsed.log) || !Array.isArray(parsed.history) || !Array.isArray(parsed.badges)) return null;
    return {
      version: 1,
      user: parsed.user,
      log: parsed.log,
      logDate: typeof parsed.logDate === 'string' ? parsed.logDate : localDateKey(),
      history: parsed.history,
      badges: parsed.badges,
    };
  } catch {
    return null;
  }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [log, setLog] = useState<MealEntry[]>([]);
  const [history, setHistory] = useState<DailySummary[]>([]);
  const [badges, setBadges] = useState<Badge[]>(freshBadges);
  const [hydratedUserId, setHydratedUserId] = useState<string | null>(null);

  const targets = useMemo(() => generateDailyTargets(user), [user]);

  useEffect(() => {
    setHydratedUserId(null);

    if (!currentUser) {
      setUser(defaultUser);
      setLog([]);
      setHistory([]);
      setBadges(freshBadges());
      return;
    }

    const storageKey = `one_x_health_data_${currentUser.id}`;
    const stored = readPersistedData(storageKey);
    const today = localDateKey();

    if (!stored) {
      setUser({ ...defaultUser, name: currentUser.name });
      setLog([]);
      setHistory([]);
      setBadges(freshBadges());
      setHydratedUserId(currentUser.id);
      return;
    }

    setUser(stored.user);
    setBadges(stored.badges.length > 0 ? stored.badges : freshBadges());

    if (stored.logDate === today) {
      setLog(stored.log);
      setHistory(stored.history);
    } else {
      const previousCalories = stored.log.reduce((total, meal) => total + meal.calories, 0);
      const previousTarget = generateDailyTargets(stored.user).calories;
      const rolloverSummary: DailySummary | null = stored.log.length > 0
        ? {
            date: stored.logDate,
            caloriesConsumed: previousCalories,
            targetMet: Math.abs(previousCalories - previousTarget) < 200,
          }
        : null;

      const nextHistory = rolloverSummary
        ? [...stored.history.filter((entry) => entry.date !== rolloverSummary.date), rolloverSummary]
        : stored.history;

      setLog([]);
      setHistory(nextHistory);
    }

    setHydratedUserId(currentUser.id);
  }, [currentUser]);

  const todayCalories = useMemo(() => log.reduce((total, meal) => total + meal.calories, 0), [log]);
  const todayTargetMet = log.length > 0 && Math.abs(todayCalories - targets.calories) < 200;
  const streak = useMemo(() => {
    if (!todayTargetMet) return calculateStreak(history);
    const today = localDateKey();
    const withToday = [...history.filter((entry) => entry.date !== today), { date: today, caloriesConsumed: todayCalories, targetMet: true }];
    return calculateStreak(withToday);
  }, [history, todayCalories, todayTargetMet]);

  useEffect(() => {
    if (!currentUser || hydratedUserId !== currentUser.id) return;
    const dataToSave: PersistedData = {
      version: 1,
      user,
      log,
      logDate: localDateKey(),
      history,
      badges,
    };
    localStorage.setItem(`one_x_health_data_${currentUser.id}`, JSON.stringify(dataToSave));
  }, [user, log, history, badges, currentUser, hydratedUserId]);

  useEffect(() => {
    if (!currentUser || hydratedUserId !== currentUser.id) return;
    setBadges((currentBadges) => checkBadges(currentBadges, log, targets, streak));
  }, [currentUser, hydratedUserId, log, targets, streak]);

  const updateUser = (newUser: UserProfile) => setUser(newUser);

  const addMeal = (mealData: Omit<MealEntry, 'id' | 'timestamp'>) => {
    const newMeal: MealEntry = {
      ...mealData,
      id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      timestamp: Date.now(),
    };
    setLog((previous) => [newMeal, ...previous]);
  };

  const deleteMeal = (id: string) => setLog((previous) => previous.filter((meal) => meal.id !== id));

  return (
    <AppContext.Provider value={{ user, targets, log, history, badges, streak, updateUser, addMeal, deleteMeal }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
