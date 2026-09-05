export type PlanType = "free" | "career" | "semester" | "master";

export interface UserPreferences {
  selectedProfile?: string;
  selectedCareerId?: string;
  startTurnus?: "WiSe" | "SoSe";
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  provider?: "email" | "google" | "developer";
  isPremium: boolean;
  plan: PlanType;
  planName?: string;
  createdAt: string;
  preferences?: UserPreferences;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  register: (name: string, email: string, password?: string) => Promise<boolean>;
  loginWithGoogle: (googleCredential?: string, mockProfile?: { name: string; email: string; avatarUrl?: string }) => Promise<boolean>;
  logout: () => void;
  loginAsDeveloper: () => void;
  togglePremium: () => void;
  upgradePlan: (plan: PlanType) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
}
