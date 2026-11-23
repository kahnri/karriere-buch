"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  HubLocale,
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
    roleLabel: string;
    levelLabel: string;
    tasksLabel: string;
    tasksHint: string;
    levels: Record<SeniorityLevel, string>;
    ctaAnalyze: string;
    ctaNote: string;
    backToEdit: string;
    resilience: string;
    automatable: string;
    salaryAi: string;
    salaryToday: string;
    zoneAutomate: string;
    zoneAugment: string;
    zoneMoat: string;
    tasksResultHeading: string;
    pivotsHeading: string;
    launchHub: string;
    hubHint: string;
    copyResult: string;
    copied: string;
    shareLinkedIn: string;
    fullReport: string;
  }
> = {
  de: {
    roleLabel: "Beruf",
    levelLabel: "Level",
    tasksLabel: "Was machst du in einer normalen Arbeitswoche?",
    tasksHint: "Wähle deine echten Aufgaben aus — daraus berechnen wir dein persönliches Profil.",
    levels: { junior: "Junior", mid: "Mid-Level", senior: "Senior / Lead" },
    ctaAnalyze: "Auswertung anzeigen",
    ctaNote: "Sofortiges Ergebnis · ohne Anmeldung",
    backToEdit: "Aufgaben anpassen",
    resilience: "Resilienz-Score",
    automatable: "Automatisierbar",
    salaryAi: "AI-Ready Gehalt",
    salaryToday: "heute",
    zoneAutomate: "Automatisierung",
    zoneAugment: "KI-Hebel",
    zoneMoat: "Sicher (Moat)",
    tasksResultHeading: "Aufgaben im Detail",
    pivotsHeading: "Sinnvolle nächste Rollen (Pivots)",
    launchHub: "90-Tage-Plan im Hub starten",
    hubHint: "6 konkrete Praxis-Missionen + wöchentlicher Radar für deine Rolle.",
    copyResult: "Link kopieren",
    copied: "Kopiert",
    shareLinkedIn: "LinkedIn",
    fullReport: "Vollständiger Report",
  },
  en: {
    roleLabel: "Role",
    levelLabel: "Level",
    tasksLabel: "What do you actually do in a normal workweek?",
    tasksHint: "Check your real weekly tasks to generate your breakdown.",
    levels: { junior: "Junior", mid: "Mid-Level", senior: "Senior / Lead" },
    ctaAnalyze: "Show breakdown",
    ctaNote: "Instant result · no signup",
    backToEdit: "Edit tasks",
    resilience: "Resilience",
    automatable: "Automatable",
    salaryAi: "AI-Ready Pay",
    salaryToday: "today",
    zoneAutomate: "Automated",
    zoneAugment: "AI Leverage",
    zoneMoat: "Human Moat",
    tasksResultHeading: "Task breakdown",
    pivotsHeading: "Strongest adjacent pivots",
    launchHub: "Open 90-day plan in Hub",
    hubHint: "6 hands-on missions + noise-free weekly radar for your role.",
    copyResult: "Copy link",
    copied: "Copied",
    shareLinkedIn: "LinkedIn",
    fullReport: "Full role report",
  },
  tr: {
    roleLabel: "Meslek",
    levelLabel: "Seviye",
    tasksLabel: "Normal bir iş haftasında gerçekten neleri yapıyorsun?",
    tasksHint: "Kendi haftalık işlerini işaretle — sonucu ona göre hesaplayalım.",
    levels: { junior: "Junior", mid: "Mid-Level", senior: "Senior / Lead" },
    ctaAnalyze: "Sonucu göster",
    ctaNote: "Anında sonuç · kayıt yok",
    backToEdit: "Görevleri düzenle",
    resilience: "Dayanıklılık",
    automatable: "Otomasyon Payı",
    salaryAi: "AI-Ready Maaş",
    salaryToday: "bugün",
    zoneAutomate: "Otomasyon",
    zoneAugment: "AI Kaldıracı",
    zoneMoat: "İnsan Kalesi",
    tasksResultHeading: "Görev bazlı döküm",
    pivotsHeading: "En mantıklı kariyer geçişleri",
    launchHub: "90 günlük planı Hub'da aç",
    hubHint: "Mesleğine özel 6 pratik görev ve gürültüsüz haftalık radar.",
    copyResult: "Linki kopyala",
    copied: "Kopyalandı",
    shareLinkedIn: "LinkedIn",
    fullReport: "Tam rapor",
  },
};

export function AICareerXRay({ locale, initialRoleSlug }: AICareerXRayProps) {
  const router = useRouter();
  const c = COPY[locale];

  const [step, setStep] = useState<"input" | "result">("input");
  const [roleSlug, setRoleSlug] = useState<string>(
    initialRoleSlug && ALL_AI_CAREER_ROLES.some((r) => r.slug === initialRoleSlug)
      ? initialRoleSlug
      : ALL_AI_CAREER_ROLES[0].slug
  );
  const [seniority, setSeniority] = useState<SeniorityLevel>("mid");
  const [selectedTaskMap, setSelectedTaskMap] = useState<Record<string, string[]>>({});
  const [copied, setCopied] = useState(false);

  const activeRole = useMemo(
    () =>
      ALL_AI_CAREER_ROLES.find((r) => r.slug === roleSlug) ||
      ALL_AI_CAREER_ROLES[0],
    [roleSlug]
  );

  const selectedTaskIds = useMemo(() => {
    const custom = selectedTaskMap[activeRole.slug];
    if (custom && custom.length > 0) return custom;
    return activeRole.tasks.filter((t) => t.defaultSelected).map((t) => t.id);
  }, [activeRole, selectedTaskMap]);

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

  const analysis = useMemo(() => {
    const picked = activeRole.tasks.filter((t) => selectedTaskIds.includes(t.id));
    const total = picked.length || 1;
    const autoCount = picked.filter((t) => t.zone === "automate").length;
    const augCount = picked.filter((t) => t.zone === "augment").length;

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

  const roleUrl = `https://karrierebuch.app/berufe/${activeRole.slug}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    roleUrl
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roleUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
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
          existing.roleSlug === activeRole.slug &&
          Array.isArray(existing.completedNodeIds)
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
      // ignore
    }
    router.push(`/hub?role=${activeRole.slug}`);
  };

  // STEP 1: Calm, uncluttered input sheet
  if (step === "input") {
    return (
      <div
        id="check"
        className="max-w-2xl mx-auto bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-7"
      >
        {/* Role & Level row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-7 space-y-1.5">
            <label
              htmlFor="xray-role-select"
              className="block text-xs font-medium text-stone-500 dark:text-stone-400"
            >
              {c.roleLabel}
            </label>
            <select
              id="xray-role-select"
              value={roleSlug}
              onChange={(e) => setRoleSlug(e.target.value)}
              className="w-full h-11 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-sm font-medium text-[#141413] dark:text-white focus:outline-none focus:border-[#141413] dark:focus:border-stone-300 cursor-pointer"
            >
              {ALL_AI_CAREER_ROLES.map((role) => (
                <option key={role.slug} value={role.slug}>
                  {pickText(role.title, locale)}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-5 space-y-1.5">
            <span className="block text-xs font-medium text-stone-500 dark:text-stone-400">
              {c.levelLabel}
            </span>
            <div className="grid grid-cols-3 h-11 rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF9F6] dark:bg-[#10100F] p-0.5 text-xs">
              {(["junior", "mid", "senior"] as SeniorityLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSeniority(lvl)}
                  className={`rounded-md font-medium transition-colors cursor-pointer ${
                    seniority === lvl
                      ? "bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413]"
                      : "text-stone-600 dark:text-stone-400 hover:text-[#141413] dark:hover:text-white"
                  }`}
                >
                  {c.levels[lvl].split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Task Checklist — zero visual clutter, zero spoilers */}
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-[#141413] dark:text-white">
              {c.tasksLabel}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              {c.tasksHint}
            </p>
          </div>

          <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {activeRole.tasks.map((task) => {
              const checked = selectedTaskIds.includes(task.id);
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="w-full py-3.5 text-left flex items-start gap-3 group cursor-pointer"
                >
                  <span
                    className={`mt-0.5 w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                      checked
                        ? "bg-[#141413] dark:bg-stone-100 border-[#141413] dark:border-stone-100 text-white dark:text-[#141413]"
                        : "border-stone-300 dark:border-stone-700 group-hover:border-stone-500"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 stroke-[2.5]" />}
                  </span>
                  <span
                    className={`text-sm leading-snug transition-colors ${
                      checked
                        ? "text-[#141413] dark:text-stone-100 font-medium"
                        : "text-stone-400 dark:text-stone-500"
                    }`}
                  >
                    {pickText(task.label, locale)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Clear Primary CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <span className="text-xs text-stone-400 dark:text-stone-500">
            {c.ctaNote}
          </span>
          <button
            type="button"
            onClick={() => setStep("result")}
            className="px-6 py-3 rounded-lg bg-[#D92D20] hover:bg-[#B42318] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>{c.ctaAnalyze}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // STEP 2: Editorial Report Sheet (clean typography + hairline dividers)
  return (
    <div
      id="check"
      className="max-w-3xl mx-auto bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-10 space-y-8"
    >
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <button
          type="button"
          onClick={() => setStep("input")}
          className="inline-flex items-center gap-1.5 text-stone-500 hover:text-[#141413] dark:hover:text-white font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{c.backToEdit}</span>
        </button>

        <div className="flex items-center gap-4 text-stone-500">
          <a
            href={linkedInHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#141413] dark:hover:text-white transition-colors"
          >
            {c.shareLinkedIn}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 hover:text-[#141413] dark:hover:text-white transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? c.copied : c.copyResult}</span>
          </button>
          <Link
            href={`/berufe/${activeRole.slug}`}
            className="hover:text-[#141413] dark:hover:text-white transition-colors"
          >
            {c.fullReport} →
          </Link>
        </div>
      </div>

      {/* Report Header */}
      <div className="space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
          {activeRole.badge} · {c.levels[seniority]}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#141413] dark:text-white">
          {pickText(activeRole.title, locale)}
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-2xl">
          {pickText(activeRole.shortSummary, locale)}
        </p>
      </div>

      {/* 3-Column Hairline KPI Strip — zero nested boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800 py-5">
        <div className="pb-4 sm:pb-0 sm:pr-6">
          <span className="text-xs text-stone-500 block">{c.resilience}</span>
          <div className="mt-1 font-mono text-3xl font-semibold text-[#141413] dark:text-white">
            {analysis.resilienceScore}
            <span className="text-sm text-stone-400 font-normal">/100</span>
          </div>
        </div>

        <div className="py-4 sm:py-0 sm:px-6">
          <span className="text-xs text-stone-500 block">{c.automatable}</span>
          <div className="mt-1 font-mono text-3xl font-semibold text-[#D92D20]">
            {analysis.automationExposure}%
          </div>
        </div>

        <div className="pt-4 sm:pt-0 sm:pl-6">
          <span className="text-xs text-stone-500 block">
            {c.salaryAi} ({activeRole.salaryUpliftPct})
          </span>
          <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold text-[#141413] dark:text-white">
            {activeRole.dachSalaryAiReady}
          </div>
          <span className="text-[11px] font-mono text-stone-400">
            {c.salaryToday}: {activeRole.dachSalaryCurrent}
          </span>
        </div>
      </div>

      {/* Minimal 4px Proportional Bar */}
      <div className="space-y-2.5">
        <div className="h-1.5 w-full bg-stone-100 dark:bg-stone-800 overflow-hidden flex rounded-full">
          {analysis.automateShare > 0 && (
            <div
              className="bg-[#D92D20]"
              style={{ width: `${analysis.automateShare}%` }}
            />
          )}
          {analysis.augmentShare > 0 && (
            <div
              className="bg-stone-400 dark:bg-stone-500"
              style={{ width: `${analysis.augmentShare}%` }}
            />
          )}
          {analysis.moatShare > 0 && (
            <div
              className="bg-[#141413] dark:bg-stone-100"
              style={{ width: `${analysis.moatShare}%` }}
            />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs font-mono text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#D92D20]" />
            {c.zoneAutomate} {analysis.automateShare}%
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-stone-400 dark:bg-stone-500" />
            {c.zoneAugment} {analysis.augmentShare}%
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#141413] dark:bg-stone-100" />
            {c.zoneMoat} {analysis.moatShare}%
          </span>
        </div>
      </div>

      {/* Clean Tabular Task Breakdown */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400">
          {c.tasksResultHeading}
        </h3>
        <div className="divide-y divide-stone-200 dark:divide-stone-800 border-t border-stone-200 dark:border-stone-800">
          {analysis.picked.map((task) => {
            const zoneLabel =
              task.zone === "automate"
                ? c.zoneAutomate
                : task.zone === "augment"
                ? c.zoneAugment
                : c.zoneMoat;
            const zoneColor =
              task.zone === "automate"
                ? "text-[#D92D20]"
                : task.zone === "augment"
                ? "text-stone-600 dark:text-stone-300"
                : "text-[#141413] dark:text-white";
            return (
              <div
                key={task.id}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start"
              >
                <div className="sm:col-span-8 space-y-1">
                  <p className="text-sm font-medium text-[#141413] dark:text-white">
                    {pickText(task.label, locale)}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                    {pickText(task.tacticalMove, locale)}
                  </p>
                </div>
                <div className="sm:col-span-4 sm:text-right space-y-1">
                  <span className={`text-xs font-mono font-medium block ${zoneColor}`}>
                    {zoneLabel} · {task.automationPct}%
                  </span>
                  <span className="text-[11px] font-mono text-stone-400 block">
                    {task.aiTools.join(" · ")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean Career Pivot Rows */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono uppercase tracking-wider text-stone-400">
          {c.pivotsHeading}
        </h3>
        <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
          {activeRole.pivotPaths.map((pivot) => (
            <div
              key={pivot.targetRole.de}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[#141413] dark:text-white">
                  {pickText(pivot.targetRole, locale)}
                </p>
                <p className="text-xs font-mono text-stone-400">
                  {pivot.missingSkills.join(" · ")}
                </p>
              </div>
              <div className="sm:text-right font-mono text-xs shrink-0 space-y-0.5">
                <span className="block font-semibold text-[#141413] dark:text-white">
                  {pivot.salaryDelta}
                </span>
                <span className="block text-stone-400">
                  {pivot.overlapPct}% Match · {pivot.riskDrop}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quiet Editorial Next Step */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md">
          {c.hubHint}
        </p>
        <button
          type="button"
          onClick={handleLaunchHub}
          className="px-6 py-3 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-sm font-medium inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
        >
          <span>{c.launchHub}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
