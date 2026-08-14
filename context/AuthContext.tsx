import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AuthUser } from '../types';

interface AuthContextType {
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (profileName: string) => Promise<void>;
  register: (profileName: string) => Promise<void>;
  logout: () => void;
}

const SESSION_KEY = 'one_x_health_demo_user';
const AuthContext = createContext<AuthContextType | undefined>(undefined);

const readStoredUser = (): AuthUser | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (typeof parsed.id !== 'string' || typeof parsed.name !== 'string') {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }

    return parsed as AuthUser;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
};

const createDemoUser = (profileName: string): AuthUser => {
  const normalizedName = profileName.trim().replace(/\s+/g, ' ');
  if (normalizedName.length < 1 || normalizedName.length > 80) {
    throw new Error('Enter a profile name between 1 and 80 characters.');
  }

  return {
    id: normalizedName.toLocaleLowerCase(),
    name: normalizedName,
  };
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setCurrentUser(readStoredUser());
    setIsLoading(false);
  }, []);

  const login = async (profileName: string) => {
    const user = createDemoUser(profileName);
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    setCurrentUser(user);
  };

  const register = async (profileName: string) => {
    await login(profileName);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: currentUser !== null,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
