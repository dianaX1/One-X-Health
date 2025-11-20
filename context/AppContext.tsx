import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, UserProfile, DailyTarget, MealEntry, DailySummary, Badge } from '../types';
import { generateDailyTargets } from '../services/nutritionLogic';
import { BADGE_DEFINITIONS, checkBadges, calculateStreak } from '../services/gamification';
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

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  
  // State
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [targets, setTargets] = useState<DailyTarget | null>(null);
  const [log, setLog] = useState<MealEntry[]>([]);
  const [history, setHistory] = useState<DailySummary[]>([]);
  const [badges, setBadges] = useState<Badge[]>(
    BADGE_DEFINITIONS.map(b => ({ ...b, unlocked: false }))
  );
  const [streak, setStreak] = useState(0);

  // 1. Load User Data on Auth Change
  useEffect(() => {
    if (currentUser) {
      const storedData = localStorage.getItem(`onex_data_${currentUser.id}`);
      if (storedData) {
        const parsed = JSON.parse(storedData);
        setUser(parsed.user || defaultUser);
        setLog(parsed.log || []);
        setHistory(parsed.history || []);
        setBadges(parsed.badges || BADGE_DEFINITIONS.map(b => ({ ...b, unlocked: false })));
      } else {
        // New user defaults
        setUser({ ...defaultUser, name: currentUser.name });
        setLog([]);
        setHistory([]); // Start with empty history
        setBadges(BADGE_DEFINITIONS.map(b => ({ ...b, unlocked: false })));
      }
    } else {
      // Reset if no user
      setUser(defaultUser);
      setLog([]);
      setHistory([]);
      setStreak(0);
    }
  }, [currentUser]);

  // 2. Save Data on Change
  useEffect(() => {
    if (currentUser) {
      const dataToSave = { user, log, history, badges };
      localStorage.setItem(`onex_data_${currentUser.id}`, JSON.stringify(dataToSave));
    }
  }, [user, log, history, badges, currentUser]);

  // 3. Recalculate Targets when User updates
  useEffect(() => {
    const t = generateDailyTargets(user);
    setTargets(t);
  }, [user]);

  // 4. Gamification Loop: Check streaks and badges whenever log or history changes
  useEffect(() => {
    if (!targets) return;
    
    // Update Badges
    const updatedBadges = checkBadges(badges, log, targets, streak);
    
    // Only update state if something changed to avoid infinite loops
    const hasNewBadge = updatedBadges.some((b, i) => b.unlocked !== badges[i].unlocked);
    if (hasNewBadge) {
      setBadges(updatedBadges);
    }
    
    // Calculate Streak
    // For demo purposes, let's seed some history if it's empty to show the UI
    let activeHistory = history;
    
    // If user has no history, let's pretend they had a good day yesterday for the demo visualization
    // In a real app, this wouldn't exist.
    if (currentUser && history.length === 0) {
       const yesterday = new Date();
       yesterday.setDate(yesterday.getDate() - 1);
       const mockHistory: DailySummary[] = [
         { date: yesterday.toISOString().split('T')[0], caloriesConsumed: 2000, targetMet: true }
       ];
       // We won't save this to state directly to avoid loop, just use for calculation locally if needed
       // But for the "Streak" number to appear, let's actually set it if empty
       // setHistory(mockHistory); // Uncommenting this would force a streak of 1
    }

    const calculatedStreak = calculateStreak(activeHistory);
    
    // If today's goal is met, streak + 1 (optimistic UI)
    const todayCals = log.reduce((a, b) => a + b.calories, 0);
    const targetMetToday = Math.abs(todayCals - targets.calories) < 200; // buffer
    
    setStreak(calculatedStreak + (targetMetToday ? 1 : 0));

  }, [log, history, targets]);

  const updateUser = (newUser: UserProfile) => {
    setUser(newUser);
  };

  const addMeal = (mealData: Omit<MealEntry, 'id' | 'timestamp'>) => {
    const newMeal: MealEntry = {
      ...mealData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    setLog(prev => [newMeal, ...prev]);
  };

  const deleteMeal = (id: string) => {
    setLog(prev => prev.filter(m => m.id !== id));
  };

  const calculateTargets = () => {
    const t = generateDailyTargets(user);
    setTargets(t);
  };

  return (
    <AppContext.Provider value={{ 
      user, targets, log, history, badges, streak,
      updateUser, addMeal, deleteMeal, calculateTargets 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};