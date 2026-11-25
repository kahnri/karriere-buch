"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Copy, FileText, Loader2, Upload, X } from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  AiCareerRole,
  HubLocale,
  pickText,
} from "@/data/ai_career_roles";
import { RoleSearchCombobox } from "@/components/career-hub/RoleSearchCombobox";
import { ProUpgradeModal } from "@/components/career-hub/ProUpgradeModal";
import {
  FREE_CUSTOM_XRAY_LIMIT,
  incrementFreeUsage,
  readFreeUsage,
  readHubProState,
} from "@/lib/hubProClient";
import {
  localizeBadge,
  localizeRiskDrop,
  localizeSalaryText,
  localizeToolChip,
} from "@/lib/roleLocalization";
import { SITE_URL } from "@/lib/siteConfig";
import type { JobMatchResult } from "@/lib/jobMatchTypes";
import { trackFunnelEvent } from "@/lib/trackEvent";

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
  customRole?: AiCareerRole | null;
  artifactLinks?: Record<string, string>;
  publishedProfileHandle?: string;
  publishedProfileUrl?: string;
  lastJobMatch?: JobMatchResult | null;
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
    modeCatalog: string;
    modeCustom: string;
    customTextLabel: string;
    customTextPlaceholder: string;
    customFileLabel: string;
    customFilePick: string;
    customAnalyzeBtn: string;
    customAnalyzing: string;
    customNote: string;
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
    modeCatalog: "50 Berufe",
    modeCustom: "Eigener CV / Jobtext",
    customTextLabel: "Lebenslauf oder Stellenanzeige einfügen",
    customTextPlaceholder:
      "Position, Aufgaben, Tech-Stack oder Text einer Stellenanzeige hier einfügen (mind. 20 Zeichen)...",
    customFileLabel: "Oder PDF / TXT hochladen (max. 10 MB)",
    customFilePick: "Datei auswählen",
    customAnalyzeBtn: "Eigenes Profil zerlegen",
    customAnalyzing: "Profil wird zerlegt...",
    customNote: "DSGVO-konforme Analyse · keine Speicherung auf Servern",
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
    modeCatalog: "50 Roles",
    modeCustom: "Own CV / Job Text",
    customTextLabel: "Paste CV or job description",
    customTextPlaceholder:
      "Paste role, daily tasks, tools, or a job posting here (min. 20 chars)...",
    customFileLabel: "Or upload PDF / TXT (max 10 MB)",
    customFilePick: "Choose file",
    customAnalyzeBtn: "Analyze my profile",
    customAnalyzing: "Analyzing profile...",
    customNote: "Instant X-Ray · no signup required",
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
    modeCatalog: "50 Meslek",
    modeCustom: "Kendi CV / İş İlanı",
    customTextLabel: "Özgeçmiş veya iş ilanı metni yapıştır",
    customTextPlaceholder:
      "Pozisyon, günlük işler, kullandığın araçlar veya iş ilanını yapıştır (en az 20 karakter)...",
    customFileLabel: "Veya PDF / TXT yükle (maks. 10 MB)",
    customFilePick: "Dosya seç",
    customAnalyzeBtn: "Profilimi analiz et",
    customAnalyzing: "Profil analiz ediliyor...",
    customNote: "Anında kişisel analiz · kayıt gerektirmez",
  },
};

export function AICareerXRay({ locale, initialRoleSlug }: AICareerXRayProps) {
  const router = useRouter();
  const c = COPY[locale];

  const [step, setStep] = useState<"input" | "result">("input");
  const [inputMode, setInputMode] = useState<"catalog" | "custom">("catalog");
  const [roleSlug, setRoleSlug] = useState<string>(
    initialRoleSlug && ALL_AI_CAREER_ROLES.some((r) => r.slug === initialRoleSlug)
      ? initialRoleSlug
      : ALL_AI_CAREER_ROLES[0].slug
  );
  const [seniority, setSeniority] = useState<SeniorityLevel>("mid");
  const [selectedTaskMap, setSelectedTaskMap] = useState<Record<string, string[]>>({});
  const [copied, setCopied] = useState(false);

  const [customRole, setCustomRole] = useState<AiCareerRole | null>(null);
  const [customText, setCustomText] = useState("");
  const [customFile, setCustomFile] = useState<File | null>(null);
  const [customLoading, setCustomLoading] = useState(false);
  const [customError, setCustomError] = useState<string | null>(null);
  const [proModalOpen, setProModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeRole = useMemo(() => {
    if (customRole && roleSlug === customRole.slug) {
      return customRole;
    }
    return (
      ALL_AI_CAREER_ROLES.find((r) => r.slug === roleSlug) ||
      ALL_AI_CAREER_ROLES[0]
    );
  }, [roleSlug, customRole]);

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

  const isCustomRole = activeRole.slug.startsWith("custom-");
  const roleUrl = isCustomRole
    ? `${SITE_URL}/hub?role=custom`
    : `${SITE_URL}/berufe/${activeRole.slug}`;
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

  const handleCustomAnalyze = async () => {
    setCustomError(null);
    if (
      !readHubProState().isPro &&
      readFreeUsage().customXrayRuns >= FREE_CUSTOM_XRAY_LIMIT
    ) {
      setProModalOpen(true);
      return;
    }
    setCustomLoading(true);
    try {
      let res: Response;
      if (customFile) {
        const fd = new FormData();
        fd.append("file", customFile);
        if (customText.trim()) fd.append("text", customText.trim());
        fd.append("seniority", seniority);
        fd.append("locale", locale);
        res = await fetch("/api/career-xray", { method: "POST", body: fd });
      } else {
        res = await fetch("/api/career-xray", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: customText.trim(),
            seniority,
            locale,
          }),
        });
      }

      const data = (await res.json()) as {
        ok?: boolean;
        role?: AiCareerRole;
        error?: string;
      };

      if (!res.ok || !data.role) {
        setCustomError(
          data.error ||
            (locale === "en"
              ? "Analysis failed."
              : locale === "tr"
              ? "Analiz başarısız oldu."
              : "Analyse fehlgeschlagen.")
        );
        return;
      }

      if (!readHubProState().isPro) {
        incrementFreeUsage("customXray");
      }
      setCustomRole(data.role);
      setRoleSlug(data.role.slug);
      setSelectedTaskMap((prev) => ({
        ...prev,
        [data.role!.slug]: data.role!.tasks.map((t) => t.id),
      }));
      setStep("result");
    } catch {
      setCustomError(
        locale === "en"
          ? "Network error while analyzing."
          : locale === "tr"
          ? "Analiz sırasında ağ hatası oluştu."
          : "Netzwerkfehler bei der Analyse."
      );
    } finally {
      setCustomLoading(false);
    }
  };

  const handleLaunchHub = (initialTab?: "roadmap" | "matcher") => {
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
        customRole: isCustomRole ? activeRole : existing.customRole,
        artifactLinks: existing.artifactLinks,
        publishedProfileHandle: existing.publishedProfileHandle,
        publishedProfileUrl: existing.publishedProfileUrl,
        lastJobMatch: existing.lastJobMatch,
      };
      localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // ignore
    }
    trackFunnelEvent("hub_launch", activeRole.slug);
    const roleParam = isCustomRole ? "custom" : activeRole.slug;
    const tabSuffix = initialTab === "matcher" ? "&tab=matcher" : "";
    router.push(`/hub?role=${roleParam}${tabSuffix}`);
  };

  // STEP 1: Calm, uncluttered input sheet
  if (step === "input") {
    return (
      <div
        id="check"
        className="max-w-2xl mx-auto bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-7"
      >
        {/* Quiet Swiss Mode Switch */}
        <div className="flex items-center gap-6 border-b border-stone-200 dark:border-stone-800 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => {
              setInputMode("catalog");
              setCustomError(null);
              if (roleSlug.startsWith("custom-")) {
                setRoleSlug(ALL_AI_CAREER_ROLES[0].slug);
              }
            }}
            className={`pb-3 font-medium transition-colors border-b-2 -mb-px cursor-pointer ${
              inputMode === "catalog"
                ? "border-[#141413] dark:border-stone-100 text-[#141413] dark:text-white"
                : "border-transparent text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
            }`}
          >
            {c.modeCatalog}
          </button>
          <button
            type="button"
            onClick={() => {
              setInputMode("custom");
              setCustomError(null);
            }}
            className={`pb-3 font-medium transition-colors border-b-2 -mb-px cursor-pointer ${
              inputMode === "custom"
                ? "border-[#D92D20] text-[#141413] dark:text-white"
                : "border-transparent text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
            }`}
          >
            {c.modeCustom}
          </button>
        </div>

        {inputMode === "catalog" ? (
          <>
            {/* Role & Level row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 space-y-1.5">
                <label
                  htmlFor="xray-role-select"
                  className="block text-xs font-medium text-stone-500 dark:text-stone-400"
                >
                  {c.roleLabel}
                </label>
                <RoleSearchCombobox
                  id="xray-role-select"
                  locale={locale}
                  value={roleSlug}
                  onChange={setRoleSlug}
                />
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
                onClick={() => {
                  trackFunnelEvent("xray_catalog_run", activeRole.slug);
                  setStep("result");
                }}
                className="px-6 py-3 rounded-lg bg-[#D92D20] hover:bg-[#B42318] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{c.ctaAnalyze}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-5">
            {/* Level selector for Custom CV/JD */}
            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-stone-500 dark:text-stone-400">
                {c.levelLabel}
              </span>
              <div className="grid grid-cols-3 h-10 max-w-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF9F6] dark:bg-[#10100F] p-0.5 text-xs">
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

            {/* Paste CV or Job Description */}
            <div className="space-y-1.5">
              <label
                htmlFor="xray-custom-text"
                className="block text-xs font-medium text-stone-500 dark:text-stone-400"
              >
                {c.customTextLabel}
              </label>
              <textarea
                id="xray-custom-text"
                rows={5}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder={c.customTextPlaceholder}
                className="w-full rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 p-3.5 text-sm text-[#141413] dark:text-[#F2F1ED] placeholder:text-stone-400 focus:outline-none focus:border-[#141413] dark:focus:border-stone-400 resize-y"
              />
            </div>

            {/* Discreet PDF / TXT Upload */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-dashed border-stone-300 dark:border-stone-700 rounded-lg px-4 py-3 bg-[#FAF9F6] dark:bg-[#10100F]">
              <div className="flex items-center gap-2.5 text-xs text-stone-600 dark:text-stone-400 min-w-0">
                <FileText className="w-4 h-4 shrink-0 text-stone-400" />
                <span className="truncate">
                  {customFile ? customFile.name : c.customFileLabel}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.md,application/pdf,text/plain"
                  className="hidden"
                  onChange={(e) => {
                    const picked = e.target.files?.[0] || null;
                    setCustomFile(picked);
                    setCustomError(null);
                  }}
                />
                {customFile && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="p-1.5 rounded-md text-stone-400 hover:text-[#D92D20] transition-colors cursor-pointer"
                    aria-label="Remove file"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#171715] text-xs font-medium text-[#141413] dark:text-[#F2F1ED] hover:border-[#141413] transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{c.customFilePick}</span>
                </button>
              </div>
            </div>

            {customError && (
              <p className="text-xs text-[#D92D20] font-medium">{customError}</p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <span className="text-xs text-stone-400 dark:text-stone-500">
                {c.customNote}
              </span>
              <button
                type="button"
                disabled={customLoading}
                onClick={handleCustomAnalyze}
                className="px-6 py-3 rounded-lg bg-[#D92D20] hover:bg-[#B42318] disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {customLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{c.customAnalyzing}</span>
                  </>
                ) : (
                  <>
                    <span>{c.customAnalyzeBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        <ProUpgradeModal
          open={proModalOpen}
          onClose={() => setProModalOpen(false)}
          locale={locale}
          returnPath="/"
          triggerReason={
            locale === "en"
              ? `You have used your ${FREE_CUSTOM_XRAY_LIMIT} free custom CV scans. Unlock unlimited scans with Pro.`
              : locale === "tr"
              ? `${FREE_CUSTOM_XRAY_LIMIT} ücretsiz kişisel CV analiz hakkını kullandın. Sınırsız analiz için Pro'ya geçebilirsin.`
              : `Deine ${FREE_CUSTOM_XRAY_LIMIT} kostenlosen CV-Scans sind ausgeschöpft – mit Pro unbegrenzt.`
          }
        />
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
          {!isCustomRole && (
            <Link
              href={`/berufe/${activeRole.slug}`}
              className="hover:text-[#141413] dark:hover:text-white transition-colors"
            >
              {c.fullReport} →
            </Link>
          )}
        </div>
      </div>

      {/* Report Header */}
      <div className="space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
          {localizeBadge(activeRole.badge, locale)} · {c.levels[seniority]}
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
            {localizeSalaryText(activeRole.dachSalaryAiReady, locale)}
          </div>
          <span className="text-[11px] font-mono text-stone-400">
            {c.salaryToday}: {localizeSalaryText(activeRole.dachSalaryCurrent, locale)}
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
                    {task.aiTools.map((tool) => localizeToolChip(tool, locale)).join(" · ")}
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
                  {pivot.missingSkills.map((skill) => localizeToolChip(skill, locale)).join(" · ")}
                </p>
              </div>
              <div className="sm:text-right font-mono text-xs shrink-0 space-y-0.5">
                <span className="block font-semibold text-[#141413] dark:text-white">
                  {localizeSalaryText(pivot.salaryDelta, locale)}
                </span>
                <span className="block text-stone-400">
                  {pivot.overlapPct}% {locale === "tr" ? "Eşleşme" : "Match"} ·{" "}
                  {localizeRiskDrop(pivot.riskDrop, locale)}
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
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLaunchHub("matcher")}
            className="px-4 py-3 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-[#141413] dark:hover:border-stone-400 text-xs sm:text-sm font-medium text-[#141413] dark:text-stone-100 transition-colors cursor-pointer"
          >
            {locale === "en"
              ? "Match a job ad →"
              : locale === "tr"
              ? "İş ilanıyla eşleştir →"
              : "Stellenanzeige abgleichen →"}
          </button>
          <button
            type="button"
            onClick={() => handleLaunchHub("roadmap")}
            className="px-6 py-3 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>{c.launchHub}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
