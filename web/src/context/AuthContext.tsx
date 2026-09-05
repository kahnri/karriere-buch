"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User, AuthContextType, PlanType, UserPreferences } from "@/types/auth";

const STORAGE_KEY = "karrierebuch_auth_user";

export const DEVELOPER_USER: User = {
  id: "usr_kagan_dev",
  name: "Kağan Bağdemir",
  email: "kagan@kaganbagdemir.de",
  isPremium: true,
  plan: "semester",
  planName: "Semester Pass (Pro All-Access)",
  createdAt: "2026-09-01T10:00:00.000Z",
  preferences: {
    selectedProfile: "IT in Produktion und Logistik",
    selectedCareerId: "car_ai_robotics",
    startTurnus: "WiSe",
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore user session from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("karrierbuch_auth_user");
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (err) {
      console.warn("Failed to read user from localStorage:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Sync user state to localStorage
  const saveUser = (newUser: User | null) => {
    setUser(newUser);
    try {
      if (newUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (err) {
      console.warn("Failed to write user to localStorage:", err);
    }
  };

  const login = async (email: string, _password?: string): Promise<boolean> => {
    const trimmedEmail = email.trim().toLowerCase();

    // If logging in with Kağan's email, automatically grant the Pro Developer account
    if (trimmedEmail === DEVELOPER_USER.email.toLowerCase() || trimmedEmail.includes("kagan")) {
      saveUser(DEVELOPER_USER);
      return true;
    }

    // Default registered user
    const loggedUser: User = {
      id: `usr_${Date.now()}`,
      name: email.split("@")[0] || "Öğrenci",
      email: trimmedEmail,
      isPremium: false,
      plan: "free",
      planName: "Kostenlos / Free",
      createdAt: new Date().toISOString(),
      preferences: {},
    };

    saveUser(loggedUser);
    return true;
  };

  const register = async (name: string, email: string, _password?: string): Promise<boolean> => {
    const trimmedEmail = email.trim().toLowerCase();

    // If developer name or email
    if (trimmedEmail === DEVELOPER_USER.email.toLowerCase()) {
      saveUser(DEVELOPER_USER);
      return true;
    }

    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: name.trim() || email.split("@")[0],
      email: trimmedEmail,
      isPremium: false,
      plan: "free",
      planName: "Kostenlos / Free",
      createdAt: new Date().toISOString(),
      preferences: {},
    };

    saveUser(newUser);
    return true;
  };

  const loginWithGoogle = async (
    googleCredential?: string,
    mockProfile?: { name: string; email: string; avatarUrl?: string }
  ): Promise<boolean> => {
    // 1. If real Google credential provided, verify with backend API
    if (googleCredential) {
      try {
        const res = await fetch("/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ credential: googleCredential }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || "Google-Anmeldung fehlgeschlagen.");
        }

        const data = await res.json();
        const googleUserData = data.user;

        const isDev =
          googleUserData.email.toLowerCase() === DEVELOPER_USER.email.toLowerCase() ||
          googleUserData.name.toLowerCase().includes("kagan");

        const authenticatedUser: User = {
          id: googleUserData.id || `usr_g_${Date.now()}`,
          name: googleUserData.name,
          email: googleUserData.email,
          avatarUrl: googleUserData.avatarUrl,
          provider: "google",
          isPremium: isDev,
          plan: isDev ? "semester" : "free",
          planName: isDev ? "Semester Pass (Pro All-Access)" : "Kostenlos / Free",
          createdAt: new Date().toISOString(),
          preferences: isDev ? DEVELOPER_USER.preferences : {},
        };

        saveUser(authenticatedUser);
        return true;
      } catch (err: any) {
        console.error("Failed to verify Google token:", err);
        throw err;
      }
    }

    // 2. Simulated/Test profile mode (instant test before Google Client ID is configured)
    if (mockProfile) {
      const isDev =
        mockProfile.email.toLowerCase() === DEVELOPER_USER.email.toLowerCase() ||
        mockProfile.name.toLowerCase().includes("kagan");

      const simulatedUser: User = {
        id: `usr_g_${Date.now()}`,
        name: mockProfile.name,
        email: mockProfile.email,
        avatarUrl: mockProfile.avatarUrl,
        provider: "google",
        isPremium: isDev,
        plan: isDev ? "semester" : "free",
        planName: isDev ? "Semester Pass (Pro All-Access)" : "Kostenlos / Free",
        createdAt: new Date().toISOString(),
        preferences: isDev ? DEVELOPER_USER.preferences : {},
      };

      saveUser(simulatedUser);
      return true;
    }

    return false;
  };

  const logout = () => {
    saveUser(null);
  };

  const loginAsDeveloper = () => {
    saveUser(DEVELOPER_USER);
  };

  const togglePremium = () => {
    if (!user) {
      // If not logged in, log in as developer
      loginAsDeveloper();
      return;
    }

    const updated: User = {
      ...user,
      isPremium: !user.isPremium,
      plan: !user.isPremium ? "semester" : "free",
      planName: !user.isPremium ? "Semester Pass (Pro)" : "Kostenlos / Free",
    };
    saveUser(updated);
  };

  const upgradePlan = (plan: PlanType) => {
    if (!user) {
      // Create guest converted user with chosen plan
      const converted: User = {
        id: `usr_${Date.now()}`,
        name: "Pro Öğrenci",
        email: "student@karrierebuch.de",
        isPremium: true,
        plan,
        planName: plan === "career" ? "Kariyer Raporu Pro" : plan === "master" ? "Master Hunter" : "Semester Pass",
        createdAt: new Date().toISOString(),
      };
      saveUser(converted);
      return;
    }

    const updated: User = {
      ...user,
      isPremium: true,
      plan,
      planName: plan === "career" ? "Kariyer Raporu Pro" : plan === "master" ? "Master Hunter" : "Semester Pass",
    };
    saveUser(updated);
  };

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    if (!user) return;
    const updated: User = {
      ...user,
      preferences: {
        ...user.preferences,
        ...prefs,
      },
    };
    saveUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        loginWithGoogle,
        logout,
        loginAsDeveloper,
        togglePremium,
        upgradePlan,
        updatePreferences,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
