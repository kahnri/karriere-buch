"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { User, AuthContextType, PlanType, UserPreferences, SavedStudyPlan, FeatureGate } from "@/types/auth";

const STORAGE_KEY = "karrierebuch_auth_user";

export const AUTHORIZED_PRO_EMAILS: string[] = [
  "kaganbgd@gmail.com",
  "kagan@kaganbagdemir.de",
];

export function isAuthorizedDeveloper(email?: string | null): boolean {
  if (!email) return false;
  return AUTHORIZED_PRO_EMAILS.includes(email.trim().toLowerCase());
}

export const DEVELOPER_USER: User = {
  id: "usr_kaganbgd_dev",
  name: "Kağan Bağdemir",
  email: "kaganbgd@gmail.com",
  avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=Kagan+Bagdemir&backgroundColor=121212",
  provider: "google",
  isPremium: true,
  plan: "master",
  planName: "Master-Hunter (Developer Lifetime PRO)",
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
  const [savedPlans, setSavedPlans] = useState<SavedStudyPlan[]>([]);

  // Restore user session from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("karrierbuch_auth_user");
      if (stored) {
        const parsed: User = JSON.parse(stored);
        // Automatically ensure authorized developer accounts always have lifetime PRO
        if (isAuthorizedDeveloper(parsed.email)) {
          parsed.isPremium = true;
          parsed.plan = "master";
          parsed.planName = "Master-Hunter (Developer Lifetime PRO)";
        }
        setUser(parsed);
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

  // Load saved plans for current user or guest
  const loadSavedPlansForUser = useCallback((userId?: string) => {
    try {
      const key = `karrierebuch_saved_plans_${userId || "guest"}`;
      let raw = localStorage.getItem(key);
      if (!raw && userId && userId !== "guest") {
        // Carry over plans created as a guest prior to login or payment
        const guestRaw = localStorage.getItem("karrierebuch_saved_plans_guest");
        if (guestRaw) {
          raw = guestRaw;
          localStorage.setItem(key, guestRaw);
        }
      }
      if (raw) {
        setSavedPlans(JSON.parse(raw));
      } else {
        setSavedPlans([]);
      }
    } catch (err) {
      console.warn("Failed to load saved plans:", err);
      setSavedPlans([]);
    }
  }, []);

  useEffect(() => {
    loadSavedPlansForUser(user?.id);
  }, [user?.id, loadSavedPlansForUser]);

  // Google 1-Click Sign-In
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

    // 2. Simulated/Test profile mode
    if (mockProfile) {
      const isDev = isAuthorizedDeveloper(mockProfile.email);

      const simulatedUser: User = {
        id: `usr_g_${Date.now()}`,
        name: mockProfile.name,
        email: mockProfile.email,
        avatarUrl: mockProfile.avatarUrl,
        provider: "google",
        isPremium: isDev,
        plan: isDev ? "master" : "free",
        planName: isDev ? "Master-Hunter (Developer Lifetime PRO)" : "Kostenlos / Free",
        createdAt: new Date().toISOString(),
        preferences: isDev ? DEVELOPER_USER.preferences : {},
      };

      saveUser(simulatedUser);
      return true;
    }

    return false;
  };

  const setAuthenticatedGoogleUser = useCallback(
    (googleUserData: { id: string; name: string; email: string; avatarUrl?: string }) => {
      const isDev = isAuthorizedDeveloper(googleUserData.email);

      const authenticatedUser: User = {
        id: googleUserData.id || `usr_g_${Date.now()}`,
        name: googleUserData.name,
        email: googleUserData.email,
        avatarUrl: googleUserData.avatarUrl,
        provider: "google",
        isPremium: isDev,
        plan: isDev ? "master" : "free",
        planName: isDev ? "Master-Hunter (Developer Lifetime PRO)" : "Kostenlos / Free",
        createdAt: new Date().toISOString(),
        preferences: isDev ? DEVELOPER_USER.preferences : {},
      };

      saveUser(authenticatedUser);
    },
    []
  );

  const logout = () => {
    saveUser(null);
  };

  const loginAsDeveloper = () => {
    saveUser(DEVELOPER_USER);
  };

  const togglePremium = () => {
    if (!user) return;
    // Strictly restricted to authorized developer accounts
    if (!isAuthorizedDeveloper(user.email)) return;

    const updated: User = {
      ...user,
      isPremium: !user.isPremium,
      plan: !user.isPremium ? "master" : "free",
      planName: !user.isPremium ? "Master-Hunter (Developer Lifetime PRO)" : "Kostenlos / Free",
    };
    saveUser(updated);
  };

  const hasFeatureAccess = useCallback(
    (feature: FeatureGate): boolean => {
      // 1. Authorized developer has permanent lifetime access to everything
      if (user && isAuthorizedDeveloper(user.email)) return true;

      // 2. Free or unauthenticated users have no access to locked PRO features
      if (!user || !user.isPremium || user.plan === "free") return false;

      // 3. Plan-specific feature tiers
      switch (user.plan) {
        case "master":
          // Master Hunter has access to everything including master eligibility audits
          return true;
        case "semester":
          // Semester Pass has full career, catalog filters, salary matrix, PDF & unlimited plans
          return feature !== "master_audit";
        case "career":
          // Career Report has target career optimization and PDF export
          return feature === "career" || feature === "export_pdf";
        default:
          return false;
      }
    },
    [user]
  );

  const upgradePlan = (
    plan: PlanType,
    sessionId?: string,
    customerEmail?: string,
    customerName?: string
  ) => {
    const planNames: Record<PlanType, string> = {
      career: "Karriere-Report (Einmalig)",
      semester: "Semester-Pass (Pro All-Access)",
      master: "Master-Hunter (Jahreszugang)",
      free: "Kostenlos / Free",
    };

    const effectiveEmail = (customerEmail || user?.email || "").trim();

    // 1. If payment or login belongs to authorized developer (kaganbgd@gmail.com), ALWAYS restore developer account!
    if (isAuthorizedDeveloper(effectiveEmail)) {
      const devUser: User = {
        ...DEVELOPER_USER,
        isPremium: true,
        plan: "master",
        planName: "Master-Hunter (Developer Lifetime PRO)",
        stripeSessionId: sessionId || user?.stripeSessionId,
      };
      saveUser(devUser);
      return;
    }

    // 2. If no user was logged in, create real user profile from Stripe customer data
    if (!user) {
      const email = customerEmail && customerEmail.includes("@") ? customerEmail.trim() : "kullanici@karrierebuch.app";
      const name = customerName?.trim() || (email.includes("@") ? email.split("@")[0] : "KarriereBuch Pro");
      const converted: User = {
        id: `usr_${Date.now()}`,
        name,
        email,
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=121212`,
        provider: "stripe",
        isPremium: plan !== "free",
        plan,
        planName: planNames[plan] || "Semester Pass",
        createdAt: new Date().toISOString(),
        stripeSessionId: sessionId,
      };
      saveUser(converted);
      return;
    }

    // 3. User was already logged in - upgrade their active account directly
    const updated: User = {
      ...user,
      isPremium: plan !== "free",
      plan,
      planName: planNames[plan] || "Semester Pass",
      stripeSessionId: sessionId || user.stripeSessionId,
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

  // Study Plan Persistence
  const saveCurrentPlan = (
    name: string,
    planData: Omit<SavedStudyPlan, "id" | "name" | "updatedAt">
  ): SavedStudyPlan => {
    const newPlan: SavedStudyPlan = {
      id: `plan_${Date.now()}`,
      name: name.trim() || `${planData.profileName} Planı`,
      ...planData,
      updatedAt: new Date().toISOString(),
    };

    // Replace if plan with same name exists, or prepend
    const existingIndex = savedPlans.findIndex((p) => p.name.toLowerCase() === newPlan.name.toLowerCase());
    let updated: SavedStudyPlan[];
    if (existingIndex >= 0) {
      updated = [...savedPlans];
      updated[existingIndex] = newPlan;
    } else {
      updated = [newPlan, ...savedPlans];
    }

    setSavedPlans(updated);
    try {
      const key = `karrierebuch_saved_plans_${user?.id || "guest"}`;
      localStorage.setItem(key, JSON.stringify(updated));
    } catch (e) {
      console.warn("Failed to persist saved plan:", e);
    }

    return newPlan;
  };

  const deleteSavedPlan = (id: string) => {
    const updated = savedPlans.filter((p) => p.id !== id);
    setSavedPlans(updated);
    try {
      const key = `karrierebuch_saved_plans_${user?.id || "guest"}`;
      localStorage.setItem(key, JSON.stringify(updated));
    } catch (e) {
      console.warn("Failed to delete plan:", e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginWithGoogle,
        setAuthenticatedGoogleUser,
        logout,
        loginAsDeveloper,
        togglePremium,
        upgradePlan,
        hasFeatureAccess,
        updatePreferences,
        savedPlans,
        saveCurrentPlan,
        deleteSavedPlan,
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
