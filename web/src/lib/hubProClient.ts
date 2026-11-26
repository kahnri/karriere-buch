"use client";

export type HubProTier = "free" | "pro_monthly" | "sprint_90d" | "pro";

export interface HubProState {
  isPro: boolean;
  tier: HubProTier;
  planName: string;
  email?: string;
  sessionId?: string;
  expiresAt?: string | null;
  updatedAt: string;
}

export interface FreeUsageState {
  customXrayRuns: number;
  jobMatchRuns: number;
  coverLetterRuns: number;
  interviewCoachRuns: number;
  cvBuilderRuns: number;
}

export const FREE_CUSTOM_XRAY_LIMIT = 2;
export const FREE_JOB_MATCH_LIMIT = 2;
export const FREE_COVER_LETTER_LIMIT = 1;
export const FREE_INTERVIEW_COACH_LIMIT = 2;
export const FREE_CV_BUILDER_LIMIT = 1;

const HUB_PRO_STORAGE_KEY = "kb_hub_pro_state_v1";
const HUB_USAGE_STORAGE_KEY = "kb_hub_free_usage_v1";
const LEGACY_AUTH_USER_KEY = "karrierebuch_auth_user";
const LEGACY_ENTITLEMENTS_KEY = "karrierebuch_paid_entitlements";

const DEV_EMAILS = new Set(["kaganbgd@gmail.com", "kagan@kaganbagdemir.de"]);

export function readHubProState(): HubProState {
  if (typeof window === "undefined") {
    return {
      isPro: false,
      tier: "free",
      planName: "Free",
      updatedAt: "",
    };
  }

  try {
    const raw = window.localStorage.getItem(HUB_PRO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as HubProState;
      if (parsed?.isPro) {
        if (parsed.expiresAt) {
          const exp = Date.parse(parsed.expiresAt);
          if (Number.isFinite(exp) && exp < Date.now()) {
            window.localStorage.removeItem(HUB_PRO_STORAGE_KEY);
          } else {
            return parsed;
          }
        } else {
          return parsed;
        }
      }
    }

    // Bridge existing Study-Planner Pro user if logged in
    const legacyRaw = window.localStorage.getItem(LEGACY_AUTH_USER_KEY);
    if (legacyRaw) {
      const user = JSON.parse(legacyRaw) as {
        email?: string;
        isPremium?: boolean;
        planName?: string;
        stripeSessionId?: string;
      };
      const cleanEmail = user?.email?.trim().toLowerCase() || "";
      if (user?.isPremium || DEV_EMAILS.has(cleanEmail)) {
        return {
          isPro: true,
          tier: "pro",
          planName: user.planName || "KarriereBuch PRO",
          email: cleanEmail || undefined,
          sessionId: user.stripeSessionId,
          updatedAt: new Date().toISOString(),
        };
      }
    }
  } catch {
    // ignore storage errors
  }

  return {
    isPro: false,
    tier: "free",
    planName: "Free",
    updatedAt: "",
  };
}

export function writeHubProState(next: {
  tier: Exclude<HubProTier, "free">;
  planName: string;
  email?: string;
  sessionId?: string;
  expiresAt?: string | null;
}): HubProState {
  const saved: HubProState = {
    isPro: true,
    tier: next.tier,
    planName: next.planName,
    email: next.email?.trim().toLowerCase() || undefined,
    sessionId: next.sessionId,
    expiresAt: next.expiresAt ?? null,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(HUB_PRO_STORAGE_KEY, JSON.stringify(saved));

      // Also sync into legacy entitlements map so Study Planner Pro unlocks automatically too
      if (saved.email && saved.email.includes("@")) {
        const rawMap = window.localStorage.getItem(LEGACY_ENTITLEMENTS_KEY);
        const map = rawMap ? JSON.parse(rawMap) : {};
        map[saved.email] = {
          plan: "pro",
          isPremium: true,
          planName: saved.planName,
          sessionId: saved.sessionId,
          updatedAt: saved.updatedAt,
        };
        window.localStorage.setItem(LEGACY_ENTITLEMENTS_KEY, JSON.stringify(map));
      }

      window.dispatchEvent(new Event("kb-pro-change"));
    } catch {
      // ignore
    }
  }

  return saved;
}

export function readFreeUsage(): FreeUsageState {
  if (typeof window === "undefined") {
    return {
      customXrayRuns: 0,
      jobMatchRuns: 0,
      coverLetterRuns: 0,
      interviewCoachRuns: 0,
      cvBuilderRuns: 0,
    };
  }
  try {
    const raw = window.localStorage.getItem(HUB_USAGE_STORAGE_KEY);
    if (!raw) {
      return {
        customXrayRuns: 0,
        jobMatchRuns: 0,
        coverLetterRuns: 0,
        interviewCoachRuns: 0,
        cvBuilderRuns: 0,
      };
    }
    const parsed = JSON.parse(raw) as Partial<FreeUsageState>;
    return {
      customXrayRuns: Number(parsed.customXrayRuns) || 0,
      jobMatchRuns: Number(parsed.jobMatchRuns) || 0,
      coverLetterRuns: Number(parsed.coverLetterRuns) || 0,
      interviewCoachRuns: Number(parsed.interviewCoachRuns) || 0,
      cvBuilderRuns: Number(parsed.cvBuilderRuns) || 0,
    };
  } catch {
    return {
      customXrayRuns: 0,
      jobMatchRuns: 0,
      coverLetterRuns: 0,
      interviewCoachRuns: 0,
      cvBuilderRuns: 0,
    };
  }
}

export function incrementFreeUsage(
  kind: "customXray" | "jobMatch" | "coverLetter" | "interviewCoach" | "cvBuilder",
): FreeUsageState {
  const current = readFreeUsage();
  const next: FreeUsageState = {
    customXrayRuns:
      kind === "customXray" ? current.customXrayRuns + 1 : current.customXrayRuns,
    jobMatchRuns:
      kind === "jobMatch" ? current.jobMatchRuns + 1 : current.jobMatchRuns,
    coverLetterRuns:
      kind === "coverLetter" ? current.coverLetterRuns + 1 : current.coverLetterRuns,
    interviewCoachRuns:
      kind === "interviewCoach"
        ? current.interviewCoachRuns + 1
        : current.interviewCoachRuns,
    cvBuilderRuns:
      kind === "cvBuilder" ? current.cvBuilderRuns + 1 : current.cvBuilderRuns,
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(HUB_USAGE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}
