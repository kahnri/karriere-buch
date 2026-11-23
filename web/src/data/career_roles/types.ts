export type HubLocale = "de" | "en" | "tr";

export interface LocalizedText {
  de: string;
  en: string;
  tr: string;
}

export type RoleCategoryId =
  | "tech"
  | "engineering"
  | "finance_law"
  | "business_design"
  | "health_education"
  | "early_career";

export type TaskZone = "automate" | "augment" | "moat";

export interface RoleTask {
  id: string;
  label: LocalizedText;
  zone: TaskZone;
  /** Estimated share of task effort automatable by 2026–2028 AI systems (0–100). */
  automationPct: number;
  aiTools: string[];
  tacticalMove: LocalizedText;
  defaultSelected: boolean;
}

export interface SkillNode {
  id: string;
  phase: 1 | 2 | 3;
  title: LocalizedText;
  estimatedHours: number;
  impactLabel: LocalizedText;
  dependsOn: string[];
  tools: string[];
  microMission: LocalizedText;
  proofOfWorkArtifact: LocalizedText;
}

export interface PivotPath {
  targetRole: LocalizedText;
  overlapPct: number;
  salaryDelta: string;
  riskDrop: string;
  missingSkills: string[];
  timeframe: LocalizedText;
}

export interface RadarItem {
  id: string;
  weekLabel: string;
  tag: string;
  impactLevel: "Kritisch" | "Hoch" | "Chance";
  title: LocalizedText;
  summary: LocalizedText;
  action15Min: LocalizedText;
}

export interface RoleFaq {
  question: string;
  answer: string;
}

export interface AiCareerRole {
  slug: string;
  category: RoleCategoryId;
  badge: string;
  title: LocalizedText;
  shortSummary: LocalizedText;
  dachSalaryCurrent: string;
  dachSalaryAiReady: string;
  salaryUpliftPct: string;
  marketShiftBadge: LocalizedText;
  baseAutomationRisk: number;
  tasks: RoleTask[];
  skillRoadmap: SkillNode[];
  pivotPaths: PivotPath[];
  weeklyRadar: RadarItem[];
  faqs: RoleFaq[];
}

export const AI_ROLE_CATEGORIES: Array<{
  id: RoleCategoryId | "all";
  label: LocalizedText;
}> = [
  { id: "all", label: { de: "Alle Berufe", en: "All Roles", tr: "Tüm Meslekler" } },
  { id: "tech", label: { de: "Tech & Data", en: "Tech & Data", tr: "Yazılım & Veri" } },
  { id: "engineering", label: { de: "Engineering & Bau", en: "Engineering & Build", tr: "Mühendislik & İnşaat" } },
  { id: "finance_law", label: { de: "Finance & Recht", en: "Finance & Law", tr: "Finans & Hukuk" } },
  { id: "business_design", label: { de: "Business & Design", en: "Business & Design", tr: "İş & Tasarım" } },
  { id: "health_education", label: { de: "Medizin & Bildung", en: "Health & Education", tr: "Sağlık & Eğitim" } },
  { id: "early_career", label: { de: "Einstieg & Wechsel", en: "Entry & Switch", tr: "Yeni Mezun & Geçiş" } },
];

export function pickText(text: LocalizedText, locale: HubLocale): string {
  return text[locale] || text.de;
}
