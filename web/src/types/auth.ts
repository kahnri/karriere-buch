import { PlannedModule } from "./curriculum";

export type PlanType = "free" | "pro";

export type FeatureGate =
  | "career"
  | "filters"
  | "industry"
  | "master_audit"
  | "export_pdf"
  | "unlimited_plans";

export interface UserPreferences {
  selectedProfile?: string;
  selectedCareerId?: string;
  startTurnus?: "WiSe" | "SoSe";
}

export interface SavedStudyPlan {
  id: string;
  name: string;
  profileName: string;
  careerTitle?: string;
  careerId?: string;
  startTurnus: "WiSe" | "SoSe";
  totalCredits: number;
  isValid: boolean;
  updatedAt: string;
  plan: PlannedModule[];
}

export interface InvitedFriend {
  id: string;
  identifier: string; // email or channel
  invitedAt: string;
  status: "invited" | "joined";
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  provider?: "google" | "developer" | "stripe";
  isPremium: boolean;
  plan: PlanType;
  planName?: string;
  createdAt: string;
  preferences?: UserPreferences;
  stripeSessionId?: string;
  referralCode?: string;
  referralCount?: number;
  referredBy?: string;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  loginWithGoogle: (googleCredential?: string, mockProfile?: { name: string; email: string; avatarUrl?: string }) => Promise<boolean>;
  setAuthenticatedGoogleUser: (googleUser: { id: string; name: string; email: string; avatarUrl?: string }) => void;
  logout: () => void;
  loginAsDeveloper: () => void;
  togglePremium: () => void;
  upgradePlan: (plan: PlanType, sessionId?: string, customerEmail?: string, customerName?: string) => void;
  hasFeatureAccess: (feature: FeatureGate) => boolean;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  savedPlans: SavedStudyPlan[];
  saveCurrentPlan: (name: string, planData: Omit<SavedStudyPlan, "id" | "name" | "updatedAt">) => SavedStudyPlan;
  deleteSavedPlan: (id: string) => void;
  referralCode: string;
  invitedFriends: InvitedFriend[];
  referredByCode: string | null;
  recordReferralInvite: (identifier: string, status?: "invited" | "joined") => void;
  claimReferralReward: () => boolean;
}

