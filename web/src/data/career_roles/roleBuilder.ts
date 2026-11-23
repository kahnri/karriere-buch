import {
  AiCareerRole,
  LocalizedText,
  PivotPath,
  RadarItem,
  RoleCategoryId,
  RoleFaq,
  RoleTask,
  SkillNode,
  TaskZone,
} from "./types";

export interface CompactTaskSpec {
  label: LocalizedText;
  zone: TaskZone;
  pct: number;
  tools: string[];
  move: LocalizedText;
  selected?: boolean;
}

export interface CompactNodeSpec {
  phase: 1 | 2 | 3;
  title: LocalizedText;
  hours: number;
  impact: LocalizedText;
  tools: string[];
  mission: LocalizedText;
  artifact: LocalizedText;
  dependsOnIndex?: number[];
}

export interface CompactPivotSpec {
  target: LocalizedText;
  overlap: number;
  salaryDelta: string;
  riskDrop: string;
  missing: string[];
  timeframe: LocalizedText;
}

export interface CompactRadarSpec {
  week: string;
  tag: string;
  level: "Kritisch" | "Hoch" | "Chance";
  title: LocalizedText;
  summary: LocalizedText;
  action: LocalizedText;
}

export interface CompactRoleSpec {
  slug: string;
  category: RoleCategoryId;
  badge: string;
  title: LocalizedText;
  summary: LocalizedText;
  salaryNow: string;
  salaryAi: string;
  uplift: string;
  shiftBadge: LocalizedText;
  risk: number;
  tasks: CompactTaskSpec[];
  roadmap: CompactNodeSpec[];
  pivots: CompactPivotSpec[];
  radar: CompactRadarSpec[];
  faqs: RoleFaq[];
}

export function buildCareerRole(spec: CompactRoleSpec): AiCareerRole {
  const prefix = spec.slug.replace(/[^a-z0-9]/g, "").slice(0, 10);

  const tasks: RoleTask[] = spec.tasks.map((t, idx) => ({
    id: `${prefix}-t${idx + 1}`,
    label: t.label,
    zone: t.zone,
    automationPct: t.pct,
    aiTools: t.tools,
    tacticalMove: t.move,
    defaultSelected: t.selected ?? idx !== 3,
  }));

  const skillRoadmap: SkillNode[] = spec.roadmap.map((n, idx) => ({
    id: `${prefix}-n${idx + 1}`,
    phase: n.phase,
    title: n.title,
    estimatedHours: n.hours,
    impactLabel: n.impact,
    dependsOn: (n.dependsOnIndex || []).map((depIdx) => `${prefix}-n${depIdx + 1}`),
    tools: n.tools,
    microMission: n.mission,
    proofOfWorkArtifact: n.artifact,
  }));

  const pivotPaths: PivotPath[] = spec.pivots.map((p) => ({
    targetRole: p.target,
    overlapPct: p.overlap,
    salaryDelta: p.salaryDelta,
    riskDrop: p.riskDrop,
    missingSkills: p.missing,
    timeframe: p.timeframe,
  }));

  const weeklyRadar: RadarItem[] = spec.radar.map((r, idx) => ({
    id: `${prefix}-r${idx + 1}`,
    weekLabel: r.week,
    tag: r.tag,
    impactLevel: r.level,
    title: r.title,
    summary: r.summary,
    action15Min: r.action,
  }));

  return {
    slug: spec.slug,
    category: spec.category,
    badge: spec.badge,
    title: spec.title,
    shortSummary: spec.summary,
    dachSalaryCurrent: spec.salaryNow,
    dachSalaryAiReady: spec.salaryAi,
    salaryUpliftPct: spec.uplift,
    marketShiftBadge: spec.shiftBadge,
    baseAutomationRisk: spec.risk,
    tasks,
    skillRoadmap,
    pivotPaths,
    weeklyRadar,
    faqs: spec.faqs,
  };
}
