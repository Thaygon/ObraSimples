import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

import { clearToken, getToken, TOKEN_KEY } from "@/services/api";

export type UserType = "client" | "provider";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  userType: UserType;
  avatarColor: string;
  initials: string;
  profession?: string | null;
  rating?: number;
  completedJobs?: number;
}

interface AppContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: AppUser | null;
  login: (user: AppUser) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updates: Partial<AppUser>) => void;
}

const AppContext = createContext<AppContextType>({
  isAuthenticated: false,
  isLoading: true,
  user: null,
  login: async () => {},
  logout: async () => {},
  updateUser: () => {},
});

const USER_KEY = "@obra_simples_user";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AppUser | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [stored, token] = await Promise.all([
          AsyncStorage.getItem(USER_KEY),
          getToken(),
        ]);
        if (stored && token) {
          const parsed = JSON.parse(stored) as AppUser;
          setUser(parsed);
          setIsAuthenticated(true);
        } else {
          await AsyncStorage.multiRemove([USER_KEY, TOKEN_KEY]);
        }
      } catch (e) {
        console.warn("AppContext init error:", e);
      }
      setIsLoading(false);
    })();
  }, []);

  async function login(newUser: AppUser) {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(newUser));
    setUser(newUser);
    setIsAuthenticated(true);
  }

  async function logout() {
    await Promise.all([
      AsyncStorage.removeItem(USER_KEY),
      clearToken(),
    ]);
    setUser(null);
    setIsAuthenticated(false);
  }

  function updateUser(updates: Partial<AppUser>) {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    AsyncStorage.setItem(USER_KEY, JSON.stringify(updated)).catch((e) =>
      console.warn("updateUser storage error:", e)
    );
  }

  return (
    <AppContext.Provider value={{ isAuthenticated, isLoading, user, login, logout, updateUser }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
