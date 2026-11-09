"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { User, AuthContextType, PlanType, UserPreferences, SavedStudyPlan, FeatureGate, InvitedFriend } from "@/types/auth";

const STORAGE_KEY = "karrierebuch_auth_user";
const ENTITLEMENTS_KEY = "karrierebuch_paid_entitlements";
const REFERRED_BY_KEY = "karrierebuch_referred_by";
const GUEST_REF_CODE_KEY = "karrierebuch_guest_ref_code";

export const AUTHORIZED_PRO_EMAILS: string[] = [
  "kaganbgd@gmail.com",
  "kagan@kaganbagdemir.de",
];

export function isAuthorizedDeveloper(email?: string | null): boolean {
  if (!email) return false;
  return AUTHORIZED_PRO_EMAILS.includes(email.trim().toLowerCase());
}

export interface PlanEntitlement {
  plan: PlanType;
  isPremium: boolean;
  planName: string;
  sessionId?: string;
  updatedAt: string;
}

export function getEntitlementForEmail(email?: string | null): PlanEntitlement | null {
  if (!email || !email.includes("@")) return null;
  const cleanEmail = email.trim().toLowerCase();

  if (isAuthorizedDeveloper(cleanEmail)) {
    return {
      plan: "pro",
      isPremium: true,
      planName: "KarriereBuch PRO (Developer Lifetime)",
      updatedAt: new Date().toISOString(),
    };
  }

  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(ENTITLEMENTS_KEY);
    if (raw) {
      const map: Record<string, PlanEntitlement> = JSON.parse(raw);
      if (map[cleanEmail]) {
        return map[cleanEmail];
      }
    }
  } catch (e) {
    console.warn("Failed to read entitlements map:", e);
  }

  try {
    const indRaw = localStorage.getItem(`karrierebuch_entitlement_${cleanEmail}`);
    if (indRaw) {
      return JSON.parse(indRaw);
    }
  } catch (e) {}

  return null;
}

export function saveEntitlementForEmail(
  email: string,
  plan: PlanType,
  planName: string,
  sessionId?: string
) {
  if (!email || !email.includes("@") || plan === "free") return;
  const cleanEmail = email.trim().toLowerCase();
  if (typeof window === "undefined") return;

  try {
    const raw = localStorage.getItem(ENTITLEMENTS_KEY);
    const map: Record<string, PlanEntitlement> = raw ? JSON.parse(raw) : {};
    map[cleanEmail] = {
      plan,
      isPremium: true,
      planName,
      sessionId,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(ENTITLEMENTS_KEY, JSON.stringify(map));
    localStorage.setItem(`karrierebuch_entitlement_${cleanEmail}`, JSON.stringify(map[cleanEmail]));
  } catch (e) {
    console.warn("Failed to save entitlement for email:", e);
  }
}

export const DEVELOPER_USER: User = {
  id: "usr_kaganbgd_dev",
  name: "Kağan Bağdemir",
  email: "kaganbgd@gmail.com",
  avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=Kagan+Bagdemir&backgroundColor=121212",
  provider: "google",
  isPremium: true,
  plan: "pro",
  planName: "KarriereBuch PRO (Developer Lifetime)",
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
  const [invitedFriends, setInvitedFriends] = useState<InvitedFriend[]>([]);
  const [referredByCode, setReferredByCode] = useState<string | null>(null);
  const [guestRefCode, setGuestRefCode] = useState<string>("kb-student");

  // Restore user session and referral tracking from localStorage on mount
  useEffect(() => {
    try {
      // 0. Check for incoming ?ref= parameter in URL
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const incomingRef = params.get("ref")?.trim();
        if (incomingRef) {
          localStorage.setItem(REFERRED_BY_KEY, incomingRef);
          setReferredByCode(incomingRef);
        } else {
          const savedRef = localStorage.getItem(REFERRED_BY_KEY);
          if (savedRef) setReferredByCode(savedRef);
        }

        // Ensure guest has a persistent referral code
        let savedGuestCode = localStorage.getItem(GUEST_REF_CODE_KEY);
        if (!savedGuestCode) {
          savedGuestCode = `kb-${Math.random().toString(36).substring(2, 7)}`;
          localStorage.setItem(GUEST_REF_CODE_KEY, savedGuestCode);
        }
        setGuestRefCode(savedGuestCode);
      }

      const stored = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("karrierbuch_auth_user");
      if (stored) {
        const parsed: User = JSON.parse(stored);
        const email = parsed.email?.trim().toLowerCase();

        // 1. Automatically ensure authorized developer accounts always have lifetime PRO
        if (isAuthorizedDeveloper(email)) {
          parsed.isPremium = true;
          parsed.plan = "pro";
          parsed.planName = "KarriereBuch PRO (Developer Lifetime)";
        } else {
          // 2. Check if this email has a recorded paid entitlement
          const entitlement = getEntitlementForEmail(email);
          if (entitlement && entitlement.isPremium) {
            parsed.isPremium = true;
            parsed.plan = (entitlement.plan === "free" ? "free" : "pro") as PlanType;
            parsed.planName = entitlement.planName || "KarriereBuch PRO (All-Access)";
          } else if (parsed.isPremium && parsed.plan !== "free") {
            parsed.plan = "pro";
            parsed.planName = parsed.planName || "KarriereBuch PRO (All-Access)";
            // Seed entitlement for this email so it can never be lost
            saveEntitlementForEmail(
              parsed.email,
              "pro",
              parsed.planName,
              parsed.stripeSessionId
            );
          }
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

  // Load saved plans for current user or guest (merging guest & profile plans seamlessly)
  const loadSavedPlansForUser = useCallback((userId?: string) => {
    try {
      const key = `karrierebuch_saved_plans_${userId || "guest"}`;
      const rawUser = localStorage.getItem(key);
      const rawGuest = localStorage.getItem("karrierebuch_saved_plans_guest");

      const listUser: SavedStudyPlan[] = rawUser ? JSON.parse(rawUser) : [];
      const listGuest: SavedStudyPlan[] = rawGuest ? JSON.parse(rawGuest) : [];

      const mergedMap = new Map<string, SavedStudyPlan>();
      for (const p of [...listUser, ...listGuest]) {
        if (p && p.id && Array.isArray(p.plan)) {
          const dedupKey = `${(p.programSlug || "").toLowerCase()}::${p.name.trim().toLowerCase()}`;
          if (!mergedMap.has(dedupKey)) {
            mergedMap.set(dedupKey, p);
          }
        }
      }

      const merged = Array.from(mergedMap.values());
      setSavedPlans(merged);
      if (merged.length > 0) {
        localStorage.setItem(key, JSON.stringify(merged));
        localStorage.setItem("karrierebuch_saved_plans_guest", JSON.stringify(merged));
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

        const email = googleUserData.email.toLowerCase().trim();
        const isDev = isAuthorizedDeveloper(email);
        const storedEntitlement = getEntitlementForEmail(email);
        const currentActiveWasPro = Boolean(user && user.isPremium && user.plan !== "free");

        const planNames: Record<PlanType, string> = {
          pro: "KarriereBuch PRO (All-Access)",
          free: "Kostenlos / Free",
        };

        const isPro = isDev || Boolean(storedEntitlement?.isPremium) || currentActiveWasPro;
        const plan: PlanType = isDev
          ? "pro"
          : (storedEntitlement?.plan || (currentActiveWasPro ? user!.plan : "free"));

        const planName = isDev
          ? "KarriereBuch PRO (Developer Lifetime)"
          : (storedEntitlement?.planName || (currentActiveWasPro ? (user!.planName || planNames[plan]) : (plan !== "free" ? planNames[plan] : "Kostenlos / Free")));

        const sessionId = storedEntitlement?.sessionId || (currentActiveWasPro ? user?.stripeSessionId : undefined);

        const authenticatedUser: User = {
          id: googleUserData.id || `usr_g_${Date.now()}`,
          name: googleUserData.name,
          email: googleUserData.email,
          avatarUrl: googleUserData.avatarUrl,
          provider: "google",
          isPremium: isPro,
          plan,
          planName,
          createdAt: new Date().toISOString(),
          preferences: isDev ? DEVELOPER_USER.preferences : (user?.preferences || {}),
          stripeSessionId: sessionId,
        };

        if (isPro && plan !== "free") {
          saveEntitlementForEmail(email, plan, planName, sessionId);
        }

        saveUser(authenticatedUser);
        return true;
      } catch (err: any) {
        console.error("Failed to verify Google token:", err);
        throw err;
      }
    }

    // 2. Simulated/Test profile mode
    if (mockProfile) {
      const email = mockProfile.email.toLowerCase().trim();
      const isDev = isAuthorizedDeveloper(email);
      const storedEntitlement = getEntitlementForEmail(email);

      const isPro = isDev || Boolean(storedEntitlement?.isPremium);
      const plan: PlanType = isDev ? "pro" : (storedEntitlement?.plan || "free");

      const simulatedUser: User = {
        id: `usr_g_${Date.now()}`,
        name: mockProfile.name,
        email: mockProfile.email,
        avatarUrl: mockProfile.avatarUrl,
        provider: "google",
        isPremium: isPro,
        plan,
        planName: isDev ? "KarriereBuch PRO (Developer Lifetime)" : (storedEntitlement?.planName || (plan === "pro" ? "KarriereBuch PRO (All-Access)" : "Kostenlos / Free")),
        createdAt: new Date().toISOString(),
        preferences: isDev ? DEVELOPER_USER.preferences : {},
        stripeSessionId: storedEntitlement?.sessionId,
      };

      saveUser(simulatedUser);
      return true;
    }

    return false;
  };

  const setAuthenticatedGoogleUser = useCallback(
    (googleUserData: { id: string; name: string; email: string; avatarUrl?: string }) => {
      const email = googleUserData.email.toLowerCase().trim();
      const isDev = isAuthorizedDeveloper(email);

      const storedEntitlement = getEntitlementForEmail(email);
      const currentActiveWasPro = Boolean(user && user.isPremium && user.plan !== "free");

      const planNames: Record<PlanType, string> = {
        pro: "KarriereBuch PRO (All-Access)",
        free: "Kostenlos / Free",
      };

      const isPro = isDev || Boolean(storedEntitlement?.isPremium) || currentActiveWasPro;
      const plan: PlanType = isDev
        ? "pro"
        : (storedEntitlement?.plan || (currentActiveWasPro ? user!.plan : "free"));

      const planName = isDev
        ? "KarriereBuch PRO (Developer Lifetime)"
        : (storedEntitlement?.planName || (currentActiveWasPro ? (user!.planName || planNames[plan]) : (plan !== "free" ? planNames[plan] : "Kostenlos / Free")));

      const sessionId = storedEntitlement?.sessionId || (currentActiveWasPro ? user?.stripeSessionId : undefined);

      const authenticatedUser: User = {
        id: googleUserData.id || user?.id || `usr_g_${Date.now()}`,
        name: googleUserData.name,
        email: googleUserData.email,
        avatarUrl: googleUserData.avatarUrl,
        provider: "google",
        isPremium: isPro,
        plan,
        planName,
        createdAt: user?.createdAt || new Date().toISOString(),
        preferences: isDev ? DEVELOPER_USER.preferences : (user?.preferences || {}),
        stripeSessionId: sessionId,
      };

      if (isPro && plan !== "free") {
        saveEntitlementForEmail(email, plan, planName, sessionId);
      }

      saveUser(authenticatedUser);
    },
    [user]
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
      plan: !user.isPremium ? "pro" : "free",
      planName: !user.isPremium ? "KarriereBuch PRO (Developer Lifetime)" : "Kostenlos / Free",
    };
    saveUser(updated);
  };

  const hasFeatureAccess = useCallback(
    (_feature: FeatureGate): boolean => {
      // Community tool: 100% free & unlocked for all students without paywalls
      return true;
    },
    []
  );

  const upgradePlan = (
    plan: PlanType,
    sessionId?: string,
    customerEmail?: string,
    customerName?: string
  ) => {
    const planNames: Record<PlanType, string> = {
      pro: "KarriereBuch PRO (All-Access)",
      free: "Kostenlos / Free",
    };

    const effectiveEmail = (customerEmail || user?.email || "").trim();

    // 1. If payment or login belongs to authorized developer (kaganbgd@gmail.com), ALWAYS restore developer account!
    if (isAuthorizedDeveloper(effectiveEmail)) {
      const devUser: User = {
        ...DEVELOPER_USER,
        isPremium: true,
        plan: "pro",
        planName: "KarriereBuch PRO (Developer Lifetime)",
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
        planName: planNames[plan] || "KarriereBuch PRO (All-Access)",
        createdAt: new Date().toISOString(),
        stripeSessionId: sessionId,
      };
      if (plan !== "free") {
        saveEntitlementForEmail(email, plan, converted.planName || "KarriereBuch PRO (All-Access)", sessionId);
      }
      saveUser(converted);
      return;
    }

    // 3. User was already logged in - upgrade their active account directly
    const updated: User = {
      ...user,
      isPremium: plan !== "free",
      plan,
      planName: planNames[plan] || "KarriereBuch PRO (All-Access)",
      stripeSessionId: sessionId || user.stripeSessionId,
    };
    if (plan !== "free") {
      saveEntitlementForEmail(updated.email, plan, updated.planName || "KarriereBuch PRO (All-Access)", sessionId);
    }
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
  const persistPlansList = (updated: SavedStudyPlan[]) => {
    setSavedPlans(updated);
    try {
      const key = `karrierebuch_saved_plans_${user?.id || "guest"}`;
      localStorage.setItem(key, JSON.stringify(updated));
      localStorage.setItem("karrierebuch_saved_plans_guest", JSON.stringify(updated));
    } catch (e) {
      console.warn("Failed to persist saved plan:", e);
    }
  };

  const saveCurrentPlan = (
    name: string,
    planData: Omit<SavedStudyPlan, "id" | "name" | "updatedAt">
  ): SavedStudyPlan => {
    const newPlan: SavedStudyPlan = {
      id: `plan_${Date.now()}`,
      name: name.trim() || `${planData.profileName} Plan`,
      ...planData,
      updatedAt: new Date().toISOString(),
    };

    // Replace if plan with same name & program exists, or prepend
    const existingIndex = savedPlans.findIndex(
      (p) =>
        p.name.toLowerCase() === newPlan.name.toLowerCase() &&
        (p.programSlug || "") === (newPlan.programSlug || "")
    );
    let updated: SavedStudyPlan[];
    if (existingIndex >= 0) {
      updated = [...savedPlans];
      updated[existingIndex] = newPlan;
    } else {
      updated = [newPlan, ...savedPlans];
    }

    persistPlansList(updated);
    return newPlan;
  };

  const importSavedPlans = (plansToImport: SavedStudyPlan[]): number => {
    if (!Array.isArray(plansToImport) || plansToImport.length === 0) return 0;

    const validIncoming = plansToImport.filter(
      (p) => p && Array.isArray(p.plan) && p.plan.length > 0
    );
    if (validIncoming.length === 0) return 0;

    const next = [...savedPlans];
    let importedCount = 0;

    for (const rawPlan of validIncoming) {
      const normalized: SavedStudyPlan = {
        id: rawPlan.id || `plan_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: (rawPlan.name || rawPlan.profileName || "Importierter Studienplan").trim(),
        programSlug: rawPlan.programSlug ?? null,
        programLabel: rawPlan.programLabel,
        storageKey: rawPlan.storageKey,
        profileName: rawPlan.profileName || "Standard",
        careerTitle: rawPlan.careerTitle,
        careerId: rawPlan.careerId,
        startTurnus: rawPlan.startTurnus === "SoSe" ? "SoSe" : "WiSe",
        totalCredits:
          typeof rawPlan.totalCredits === "number"
            ? rawPlan.totalCredits
            : rawPlan.plan.reduce((acc, m) => acc + (Number(m.module?.credits) || 0), 0),
        isValid: rawPlan.isValid ?? true,
        updatedAt: rawPlan.updatedAt || new Date().toISOString(),
        plan: rawPlan.plan,
        completedModuleIds: Array.isArray(rawPlan.completedModuleIds)
          ? rawPlan.completedModuleIds
          : undefined,
        moduleGrades:
          rawPlan.moduleGrades && typeof rawPlan.moduleGrades === "object"
            ? rawPlan.moduleGrades
            : undefined,
      };

      const existingIdx = next.findIndex(
        (p) =>
          p.name.toLowerCase() === normalized.name.toLowerCase() &&
          (p.programSlug || "") === (normalized.programSlug || "")
      );
      if (existingIdx >= 0) {
        next[existingIdx] = normalized;
      } else {
        next.unshift(normalized);
      }
      importedCount++;
    }

    persistPlansList(next);
    return importedCount;
  };

  const deleteSavedPlan = (id: string) => {
    const updated = savedPlans.filter((p) => p.id !== id);
    persistPlansList(updated);
  };

  // Compute clean referral code for current user or guest
  const referralCode = useMemo(() => {
    if (user?.email) {
      const prefix = user.email
        .split("@")[0]
        .replace(/[^a-z0-9]/gi, "")
        .toLowerCase()
        .slice(0, 10);
      return `kb-${prefix || "stud"}`;
    }
    return guestRefCode;
  }, [user?.email, guestRefCode]);

  // Load invited friends list for user or guest
  useEffect(() => {
    try {
      const key = `karrierebuch_referrals_${user?.id || "guest"}`;
      let raw = localStorage.getItem(key);
      if (!raw && user?.id && user.id !== "guest") {
        const guestRaw = localStorage.getItem("karrierebuch_referrals_guest");
        if (guestRaw) {
          raw = guestRaw;
          localStorage.setItem(key, guestRaw);
        }
      }
      if (raw) {
        setInvitedFriends(JSON.parse(raw));
      } else {
        setInvitedFriends([]);
      }
    } catch (e) {
      console.warn("Failed to load referrals:", e);
      setInvitedFriends([]);
    }
  }, [user?.id]);

  // Record an invited friend (via email invite, WhatsApp share, Telegram share, or simulation)
  const recordReferralInvite = useCallback(
    (identifier: string, status: "invited" | "joined" = "joined") => {
      const cleanId = identifier.trim();
      if (!cleanId) return;

      setInvitedFriends((prev) => {
        // Avoid exact duplicate email invites
        if (prev.some((f) => f.identifier.toLowerCase() === cleanId.toLowerCase())) {
          return prev;
        }
        const newEntry: InvitedFriend = {
          id: `ref_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          identifier: cleanId,
          invitedAt: new Date().toISOString(),
          status,
        };
        const updated = [newEntry, ...prev];
        try {
          const key = `karrierebuch_referrals_${user?.id || "guest"}`;
          localStorage.setItem(key, JSON.stringify(updated));
        } catch (e) {
          console.warn("Failed to save referral:", e);
        }
        return updated;
      });
    },
    [user?.id]
  );

  // Claim 1-Month PRO Semester-Pass when 2+ classmates are invited
  const claimReferralReward = useCallback((): boolean => {
    if (invitedFriends.length < 2) return false;

    const rewardPlanName = "KarriereBuch PRO (Empfehlungs-Bonus • 1 Monat)";

    if (user) {
      const updated: User = {
        ...user,
        isPremium: true,
        plan: "pro",
        planName: isAuthorizedDeveloper(user.email)
          ? "KarriereBuch PRO (Developer Lifetime)"
          : rewardPlanName,
      };
      saveEntitlementForEmail(user.email, "pro", updated.planName || rewardPlanName, "ref_bonus_2_friends");
      saveUser(updated);
      return true;
    } else {
      // Guest user claiming reward -> create a local Student PRO session
      const guestProUser: User = {
        id: `usr_ref_${Date.now()}`,
        name: "Studierende/r (Empfehlungs-Bonus)",
        email: `${referralCode}@karrierebuch.app`,
        provider: "google",
        isPremium: true,
        plan: "pro",
        planName: rewardPlanName,
        createdAt: new Date().toISOString(),
      };
      saveEntitlementForEmail(guestProUser.email, "pro", rewardPlanName, "ref_bonus_2_friends");
      saveUser(guestProUser);
      return true;
    }
  }, [invitedFriends.length, user, referralCode]);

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
        importSavedPlans,
        deleteSavedPlan,
        referralCode,
        invitedFriends,
        referredByCode,
        recordReferralInvite,
        claimReferralReward,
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
