"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Flame,
  MessageCircle,
  Share2,
  Shield,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  AI_ROLE_CATEGORIES,
  ALL_AI_CAREER_ROLES,
  HubLocale,
  RoleCategoryId,
  pickText,
} from "@/data/ai_career_roles";

export type SeniorityLevel = "junior" | "mid" | "senior";

export interface SavedHubState {
  roleSlug: string;
  seniority: SeniorityLevel;
  selectedTaskIds: string[];
  completedNodeIds: string[];
  completedRadarIds: string[];
  displayName?: string;
  headline?: string;
  radarEmail?: string;
}

export const HUB_STORAGE_KEY = "kb_ai_hub_state_v1";

interface AICareerXRayProps {
  locale: HubLocale;
  initialRoleSlug?: string;
}

const COPY: Record<
  HubLocale,
  {
    step1: string;
    step2: string;
    step3: string;
    seniorityLabels: Record<SeniorityLevel, string>;
    readinessLabel: string;
    automateLabel: string;
    augmentLabel: string;
    moatLabel: string;
    salaryNow: string;
    salaryAi: string;
    taskHeading: string;
    pivotHeading: string;
    shareTitle: string;
    shareLinkedIn: string;
    shareWhatsApp: string;
    copyLink: string;
    copied: string;
    launchHub: string;
    fullReport: string;
    selectHint: string;
    overlap: string;
  }
> = {
  de: {
    step1: "1. Wähle deinen Beruf",
    step2: "2. Erfahrungslevel",
    step3: "3. Welche Aufgaben machst du wirklich wöchentlich?",
    seniorityLabels: {
      junior: "Junior / Einstieg",
      mid: "Mid-Level (3–6 J.)",
      senior: "Senior / Lead",
    },
    readinessLabel: "AI-Resilienz-Score",
    automateLabel: "Automatisierungs-Risiko",
    augmentLabel: "10x KI-Hebel",
    moatLabel: "Human Moat (Sicher)",
    salaryNow: "DACH Markt heute",
    salaryAi: "AI-Ready Profil",
    taskHeading: "Dein Aufgaben-Röntgen & konkrete Tools",
    pivotHeading: "Stärkste Karriere-Pivots (höheres Gehalt · weniger Risiko)",
    shareTitle: "Teile deine AI-Career-Card",
    shareLinkedIn: "Auf LinkedIn teilen",
    shareWhatsApp: "WhatsApp",
    copyLink: "Link kopieren",
    copied: "Kopiert!",
    launchHub: "90-Tage-Plan im Karriere-Hub starten",
    fullReport: "Kompletten Berufs-Report öffnen",
    selectHint: "Klicke Aufgaben an/ab — der Score rechnet live neu.",
    overlap: "Skill-Overlap",
  },
  en: {
    step1: "1. Select your role",
    step2: "2. Experience level",
    step3: "3. Which tasks do you actually do every week?",
    seniorityLabels: {
      junior: "Junior / Entry",
      mid: "Mid-Level (3–6y)",
      senior: "Senior / Lead",
    },
    readinessLabel: "AI Resilience Score",
    automateLabel: "Automation Risk",
    augmentLabel: "10x AI Leverage",
    moatLabel: "Human Moat",
    salaryNow: "DACH Market Today",
    salaryAi: "AI-Ready Profile",
    taskHeading: "Your Task-by-Task X-Ray & Real Tools",
    pivotHeading: "Highest-Leverage Career Pivots",
    shareTitle: "Share your AI Career Card",
    shareLinkedIn: "Share on LinkedIn",
    shareWhatsApp: "WhatsApp",
    copyLink: "Copy link",
    copied: "Copied!",
    launchHub: "Start 90-Day Plan in Career Hub",
    fullReport: "Read full role report",
    selectHint: "Toggle your real tasks — scores update live.",
    overlap: "Skill match",
  },
  tr: {
    step1: "1. Mesleğini seç",
    step2: "2. Deneyim seviyesi",
    step3: "3. Haftalık gerçekten hangi işleri yapıyorsun?",
    seniorityLabels: {
      junior: "Junior / Yeni Mezun",
      mid: "Mid-Level (3–6 Yıl)",
      senior: "Senior / Lead",
    },
    readinessLabel: "AI Dayanıklılık Skoru",
    automateLabel: "Otomasyon Riski",
    augmentLabel: "10x AI Kaldıracı",
    moatLabel: "İnsan Kalesi (Güvenli)",
    salaryNow: "DACH Mevcut Bant",
    salaryAi: "AI-Ready Profil",
    taskHeading: "Görev Bazlı Röntgen & Gerçek Araçlar",
    pivotHeading: "En Güçlü Kariyer Geçişleri (Yüksek Maaş · Düşük Risk)",
    shareTitle: "AI Kariyer Kartını Paylaş",
    shareLinkedIn: "LinkedIn'de Paylaş",
    shareWhatsApp: "WhatsApp",
    copyLink: "Linki Kopyala",
    copied: "Kopyalandı!",
    launchHub: "90 Günlük Planı Kariyer Hub'da Başlat",
    fullReport: "Tam meslek raporunu aç",
    selectHint: "Yaptığın görevleri işaretle — skor anında güncellenir.",
    overlap: "Beceri uyumu",
  },
};

export function AICareerXRay({ locale, initialRoleSlug }: AICareerXRayProps) {
  const router = useRouter();
  const c = COPY[locale];

  const [category, setCategory] = useState<RoleCategoryId | "all">("all");
  const [roleSlug, setRoleSlug] = useState<string>(
    initialRoleSlug && ALL_AI_CAREER_ROLES.some((r) => r.slug === initialRoleSlug)
      ? initialRoleSlug
      : ALL_AI_CAREER_ROLES[0].slug
  );
  const [seniority, setSeniority] = useState<SeniorityLevel>("mid");
  const [copied, setCopied] = useState(false);

  const activeRole = useMemo(
    () =>
      ALL_AI_CAREER_ROLES.find((r) => r.slug === roleSlug) ||
      ALL_AI_CAREER_ROLES[0],
    [roleSlug]
  );

  const [selectedTaskMap, setSelectedTaskMap] = useState<Record<string, string[]>>({});

  const selectedTaskIds = useMemo(() => {
    const custom = selectedTaskMap[activeRole.slug];
    if (custom && custom.length > 0) return custom;
    return activeRole.tasks.filter((t) => t.defaultSelected).map((t) => t.id);
  }, [activeRole, selectedTaskMap]);

  const filteredRoles = useMemo(() => {
    if (category === "all") return ALL_AI_CAREER_ROLES;
    return ALL_AI_CAREER_ROLES.filter((r) => r.category === category);
  }, [category]);

  const toggleTask = (taskId: string) => {
    setSelectedTaskMap((prev) => {
      const current =
        prev[activeRole.slug] ||
        activeRole.tasks.filter((t) => t.defaultSelected).map((t) => t.id);
      const exists = current.includes(taskId);
      const next = exists
        ? current.length > 1
          ? current.filter((id) => id !== taskId)
          : current
        : [...current, taskId];
      return { ...prev, [activeRole.slug]: next };
    });
  };

  // Compute deterministic task-weighted scores
  const analysis = useMemo(() => {
    const picked = activeRole.tasks.filter((t) => selectedTaskIds.includes(t.id));
    const total = picked.length || 1;
    const autoCount = picked.filter((t) => t.zone === "automate").length;
    const augCount = picked.filter((t) => t.zone === "augment").length;
    const moatCount = picked.filter((t) => t.zone === "moat").length;

    const rawAvgAutomation =
      picked.reduce((acc, t) => acc + t.automationPct, 0) / total;

    const seniorityOffset =
      seniority === "junior" ? 9 : seniority === "senior" ? -10 : 0;

    const automationExposure = Math.max(
      10,
      Math.min(92, Math.round(rawAvgAutomation + seniorityOffset))
    );

    const automateShare = Math.round((autoCount / total) * 100);
    const augmentShare = Math.round((augCount / total) * 100);
    const moatShare = Math.max(0, 100 - automateShare - augmentShare);

    const resilienceScore = Math.max(
      14,
      Math.min(
        95,
        Math.round(100 - automationExposure * 0.78 + moatShare * 0.16)
      )
    );

    return {
      picked,
      automationExposure,
      resilienceScore,
      automateShare,
      augmentShare,
      moatShare,
    };
  }, [activeRole, selectedTaskIds, seniority]);

  const roleShareUrl = `https://karrierebuch.app/berufe/${activeRole.slug}`;
  const shareSummary =
    locale === "tr"
      ? `${pickText(activeRole.title, locale)} için 2026 AI Kariyer Röntgenim: Dayanıklılık ${analysis.resilienceScore}/100 · Otomasyon Riski %${analysis.automationExposure}. Kendi mesleğini 30 saniyede test et:`
      : locale === "en"
      ? `My 2026 AI Career X-Ray for ${pickText(activeRole.title, locale)}: Resilience ${analysis.resilienceScore}/100 · Automation Exposure ${analysis.automationExposure}%. Check your exact role tasks:`
      : `Mein 2026 KI-Karriere-Röntgen als ${pickText(activeRole.title, locale)}: Resilienz ${analysis.resilienceScore}/100 · Automatisierungs-Anteil ${analysis.automationExposure}%. Prüfe deine eigenen Aufgaben in 30 Sek.:`;

  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    roleShareUrl
  )}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${shareSummary} ${roleShareUrl}`
  )}`;

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(`${shareSummary} ${roleShareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleLaunchHub = () => {
    try {
      const existingRaw = localStorage.getItem(HUB_STORAGE_KEY);
      const existing: Partial<SavedHubState> = existingRaw
        ? JSON.parse(existingRaw)
        : {};
      const nextState: SavedHubState = {
        roleSlug: activeRole.slug,
        seniority,
        selectedTaskIds,
        completedNodeIds:
          existing.roleSlug === activeRole.slug && Array.isArray(existing.completedNodeIds)
            ? existing.completedNodeIds
            : [],
        completedRadarIds: Array.isArray(existing.completedRadarIds)
          ? existing.completedRadarIds
          : [],
        displayName: existing.displayName,
        headline: existing.headline,
        radarEmail: existing.radarEmail,
      };
      localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // ignore storage errors
    }
    router.push(`/hub?role=${activeRole.slug}`);
  };

  return (
    <div
      id="xray"
      className="rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 shadow-[0_12px_40px_-12px_rgba(28,25,23,0.08)] dark:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.45)] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200/80 dark:divide-stone-800">
        {/* LEFT COLUMN: Interactive Role & Task Configurator */}
        <div className="lg:col-span-5 p-5 sm:p-7 space-y-6 bg-[#FAF9F5]/60 dark:bg-[#141413]">
          {/* Step 1: Category + Role Picker */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {c.step1}
              </span>
              <span className="text-[11px] font-mono text-stone-400">
                {filteredRoles.length} / {ALL_AI_CAREER_ROLES.length}
              </span>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-1.5">
              {AI_ROLE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    if (
                      cat.id !== "all" &&
                      activeRole.category !== cat.id
                    ) {
                      const firstInCat = ALL_AI_CAREER_ROLES.find(
                        (r) => r.category === cat.id
                      );
                      if (firstInCat) setRoleSlug(firstInCat.slug);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                    category === cat.id
                      ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]"
                      : "bg-white dark:bg-[#1C1B19] text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-800 hover:border-stone-400"
                  }`}
                >
                  {pickText(cat.label, locale)}
                </button>
              ))}
            </div>

            {/* Role cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 max-h-[235px] overflow-y-auto pr-1">
              {filteredRoles.map((role) => {
                const isSelected = role.slug === activeRole.slug;
                return (
                  <button
                    key={role.slug}
                    type="button"
                    onClick={() => setRoleSlug(role.slug)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? "bg-white dark:bg-[#1E1D1B] border-[#E5322D] shadow-xs ring-1 ring-[#E5322D]/20"
                        : "bg-white/70 dark:bg-[#181816]/80 border-stone-200/80 dark:border-stone-800/80 hover:border-stone-300 dark:hover:border-stone-700"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#1C1917] dark:text-stone-100 truncate">
                        {pickText(role.title, locale)}
                      </div>
                      <div className="text-[10px] text-stone-500 dark:text-stone-400 flex items-center gap-1.5 mt-0.5">
                        <span>{role.badge}</span>
                        <span>·</span>
                        <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                          {role.salaryUpliftPct}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#E5322D] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Seniority */}
          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400 block">
              {c.step2}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(["junior", "mid", "senior"] as SeniorityLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSeniority(lvl)}
                  className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                    seniority === lvl
                      ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] border-[#1C1917] dark:border-stone-100"
                      : "bg-white dark:bg-[#181816] text-stone-600 dark:text-stone-300 border-stone-200/80 dark:border-stone-800 hover:border-stone-300"
                  }`}
                >
                  {c.seniorityLabels[lvl]}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Interactive Real Weekly Tasks */}
          <div className="space-y-2.5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400 block">
                {c.step3}
              </span>
              <p className="text-[11px] text-stone-400 dark:text-stone-500 mt-0.5">
                {c.selectHint}
              </p>
            </div>
            <div className="space-y-1.5">
              {activeRole.tasks.map((task) => {
                const checked = selectedTaskIds.includes(task.id);
                const zoneDot =
                  task.zone === "automate"
                    ? "bg-[#E5322D]"
                    : task.zone === "augment"
                    ? "bg-amber-500"
                    : "bg-emerald-500";
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 cursor-pointer ${
                      checked
                        ? "bg-white dark:bg-[#1E1D1B] border-stone-300 dark:border-stone-700"
                        : "bg-transparent border-stone-200/60 dark:border-stone-800/60 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? "bg-[#1C1917] dark:bg-stone-100 border-[#1C1917] dark:border-stone-100 text-white dark:text-[#1C1917]"
                          : "border-stone-300 dark:border-stone-700"
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-semibold text-[#1C1917] dark:text-stone-100 leading-snug block">
                        {pickText(task.label, locale)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-stone-500 dark:text-stone-400 mt-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${zoneDot}`} />
                        <span>{task.automationPct}% AI</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Visual X-Ray Result, Pivot Matrix & Shareable Card */}
        <div className="lg:col-span-7 p-5 sm:p-7 space-y-6">
          {/* Header & Score KPI Strip */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#E5322D]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{pickText(activeRole.marketShiftBadge, locale)}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#1C1917] dark:text-white">
                  {pickText(activeRole.title, locale)}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-2xl">
                  {pickText(activeRole.shortSummary, locale)}
                </p>
              </div>
              <Link
                href={`/berufe/${activeRole.slug}`}
                className="text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] inline-flex items-center gap-1 shrink-0"
              >
                <span>{c.fullReport}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 3 KPI Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  {c.readinessLabel}
                </span>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-3xl font-black font-mono tracking-tight text-[#1C1917] dark:text-white">
                    {analysis.resilienceScore}
                  </span>
                  <span className="text-xs font-mono text-stone-400">/100</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      analysis.resilienceScore >= 65
                        ? "bg-emerald-500"
                        : analysis.resilienceScore >= 45
                        ? "bg-amber-500"
                        : "bg-[#E5322D]"
                    }`}
                    style={{ width: `${analysis.resilienceScore}%` }}
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  {c.automateLabel}
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-3xl font-black font-mono tracking-tight text-[#E5322D]">
                    {analysis.automationExposure}%
                  </span>
                  <span className="text-[11px] text-stone-500">
                    ({c.seniorityLabels[seniority].split(" ")[0]})
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-stone-500 dark:text-stone-400">
                  {analysis.picked.length} gewählte Kernaufgaben
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/60">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                  {c.salaryAi} ({activeRole.salaryUpliftPct})
                </span>
                <div className="mt-1 text-2xl font-black font-mono tracking-tight text-emerald-900 dark:text-emerald-300">
                  {activeRole.dachSalaryAiReady}
                </div>
                <p className="mt-1.5 text-[11px] text-emerald-800/80 dark:text-emerald-400/80">
                  {c.salaryNow}: <span className="font-mono font-bold">{activeRole.dachSalaryCurrent}</span>
                </p>
              </div>
            </div>

            {/* 3-Zone Proportional Breakdown Bar */}
            <div className="space-y-2">
              <div className="h-3 rounded-full overflow-hidden flex bg-stone-100 dark:bg-stone-800">
                {analysis.automateShare > 0 && (
                  <div
                    className="bg-[#E5322D] transition-all duration-300"
                    style={{ width: `${analysis.automateShare}%` }}
                  />
                )}
                {analysis.augmentShare > 0 && (
                  <div
                    className="bg-amber-500 transition-all duration-300"
                    style={{ width: `${analysis.augmentShare}%` }}
                  />
                )}
                {analysis.moatShare > 0 && (
                  <div
                    className="bg-emerald-600 transition-all duration-300"
                    style={{ width: `${analysis.moatShare}%` }}
                  />
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E5322D]" />
                  {c.automateLabel}: <strong className="font-mono">{analysis.automateShare}%</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  {c.augmentLabel}: <strong className="font-mono">{analysis.augmentShare}%</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  {c.moatLabel}: <strong className="font-mono">{analysis.moatShare}%</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Task-by-Task Breakdown */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              {c.taskHeading}
            </h3>
            <div className="space-y-2">
              {analysis.picked.map((task) => {
                const badgeConfig =
                  task.zone === "automate"
                    ? {
                        label: c.automateLabel,
                        icon: Flame,
                        cls: "bg-rose-50 dark:bg-rose-950/40 text-[#E5322D] border-rose-200/80 dark:border-rose-900/60",
                      }
                    : task.zone === "augment"
                    ? {
                        label: c.augmentLabel,
                        icon: Zap,
                        cls: "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-900/60",
                      }
                    : {
                        label: c.moatLabel,
                        icon: Shield,
                        cls: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-900/60",
                      };
                const ZoneIcon = badgeConfig.icon;
                return (
                  <div
                    key={task.id}
                    className="p-3.5 rounded-2xl bg-[#FAF9F5]/80 dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-stone-100">
                        {pickText(task.label, locale)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${badgeConfig.cls}`}
                      >
                        <ZoneIcon className="w-3 h-3" />
                        <span>
                          {badgeConfig.label} · {task.automationPct}%
                        </span>
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                      {pickText(task.tacticalMove, locale)}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {task.aiTools.map((tool) => (
                        <span
                          key={tool}
                          className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white dark:bg-[#1E1D1B] border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Career Pivot Paths */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>{c.pivotHeading}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeRole.pivotPaths.map((pivot) => (
                <div
                  key={pivot.targetRole.de}
                  className="p-4 rounded-2xl bg-white dark:bg-[#141413] border border-stone-200/90 dark:border-stone-800 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#1C1917] dark:text-stone-100 leading-snug">
                      {pickText(pivot.targetRole, locale)}
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-[10px] font-mono font-bold text-stone-700 dark:text-stone-300 shrink-0">
                      {pivot.overlapPct}% {c.overlap}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span className="text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {pivot.salaryDelta}
                    </span>
                    <span className="text-stone-400">·</span>
                    <span className="text-stone-600 dark:text-stone-300">
                      {pivot.riskDrop}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1 border-t border-stone-100 dark:border-stone-800">
                    {pivot.missingSkills.map((sk) => (
                      <span
                        key={sk}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#FAF9F5] dark:bg-[#1E1D1B] text-stone-600 dark:text-stone-300 border border-stone-200/70 dark:border-stone-800"
                      >
                        + {sk}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Primary Conversion Action + Viral Share Strip */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#1C1917] dark:bg-[#0D0D0C] text-white space-y-4 border border-stone-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>90-Tage Skill-Graph · 6 Praxis-Missionen bereit</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-stone-100">
                  Mach aus diesem Röntgen deinen konkreten 90-Tage-Plan inkl. Proof-of-Work &amp; wöchentlichem KI-Radar.
                </p>
              </div>
              <button
                type="button"
                onClick={handleLaunchHub}
                className="px-5 py-3 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-all shadow-lg cursor-pointer"
              >
                <span>{c.launchHub}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-3 border-t border-stone-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-stone-400 inline-flex items-center gap-1.5">
                <Share2 className="w-3.5 h-3.5 text-stone-400" />
                {c.shareTitle} ({analysis.resilienceScore}/100)
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={linkedInHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition-colors"
                >
                  {c.shareLinkedIn}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>{c.shareWhatsApp}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyShare}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 text-[11px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-300">{c.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{c.copyLink}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
