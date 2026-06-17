import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type UserType = "client" | "provider";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  userType: UserType;
  avatarColor: string;
  initials: string;
  profession?: string;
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

const AVATAR_COLORS = [
  "#1B4FD8",
  "#EC4899",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#F97316",
];

function getRandomColor() {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AppUser | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem("@obra_simples_user");
        if (stored) {
          const parsed = JSON.parse(stored) as AppUser;
          setUser(parsed);
          setIsAuthenticated(true);
        }
      } catch {}
      setIsLoading(false);
    })();
  }, []);

  async function login(newUser: AppUser) {
    const userWithColor: AppUser = {
      ...newUser,
      avatarColor: newUser.avatarColor || getRandomColor(),
      initials:
        newUser.name
          .split(" ")
          .slice(0, 2)
          .map((n) => n[0])
          .join("")
          .toUpperCase() || "U",
    };
    await AsyncStorage.setItem(
      "@obra_simples_user",
      JSON.stringify(userWithColor)
    );
    setUser(userWithColor);
    setIsAuthenticated(true);
  }

  async function logout() {
    await AsyncStorage.removeItem("@obra_simples_user");
    setUser(null);
    setIsAuthenticated(false);
  }

  function updateUser(updates: Partial<AppUser>) {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    AsyncStorage.setItem("@obra_simples_user", JSON.stringify(updated)).catch(
      () => {}
    );
  }

  return (
    <AppContext.Provider
      value={{ isAuthenticated, isLoading, user, login, logout, updateUser }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
