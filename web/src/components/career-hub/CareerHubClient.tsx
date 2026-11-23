"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Award,
  Bell,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  FileCheck2,
  Layers,
  Lock,
  Radio,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import {
  ALL_AI_CAREER_ROLES,
  HubLocale,
  SkillNode,
  pickText,
} from "@/data/ai_career_roles";
import { CareerHubNavbar } from "@/components/career-hub/CareerHubNavbar";
import {
  HUB_STORAGE_KEY,
  SavedHubState,
} from "@/components/career-hub/AICareerXRay";

type HubTab = "roadmap" | "radar" | "portfolio";

const PHASE_TITLES: Record<HubLocale, Record<1 | 2 | 3, { tag: string; title: string }>> = {
  de: {
    1: { tag: "Tag 1–30", title: "KI-Workflows im Alltag" },
    2: { tag: "Tag 31–60", title: "Systeme & 10x-Hebel" },
    3: { tag: "Tag 61–90", title: "Human Moat & Ownership" },
  },
  en: {
    1: { tag: "Day 1–30", title: "Daily AI Workflows" },
    2: { tag: "Day 31–60", title: "Systems & 10x Leverage" },
    3: { tag: "Day 61–90", title: "Human Moat & Ownership" },
  },
  tr: {
    1: { tag: "Gün 1–30", title: "Günlük AI İş Akışları" },
    2: { tag: "Gün 31–60", title: "Sistem & 10x Kaldıraç" },
    3: { tag: "Gün 61–90", title: "İnsan Kalesi & Sahiplik" },
  },
};

const HUB_COPY: Record<
  HubLocale,
  {
    eyebrow: string;
    roleLabel: string;
    readiness: string;
    missionsDone: string;
    hoursInvested: string;
    salaryTarget: string;
    tabs: Record<HubTab, string>;
    missionHeading: string;
    artifactHeading: string;
    toolsHeading: string;
    dependsHeading: string;
    markDone: string;
    markedDone: string;
    unlocked: string;
    prerequisiteHint: string;
    radarIntro: string;
    radarAction: string;
    radarDone: string;
    radarMark: string;
    digestTitle: string;
    digestDesc: string;
    digestPlaceholder: string;
    digestBtn: string;
    digestSaved: string;
    portfolioTitle: string;
    portfolioDesc: string;
    nameLabel: string;
    headlineLabel: string;
    copyLinkedIn: string;
    copied: string;
    emptyPortfolio: string;
    resetProgress: string;
    fullReportLink: string;
  }
> = {
  de: {
    eyebrow: "DEIN PERSÖNLICHES CAREER OS",
    roleLabel: "Aktiver Karriere-Track",
    readiness: "Live AI-Readiness",
    missionsDone: "Missionen erledigt",
    hoursInvested: "Praxis-Aufwand",
    salaryTarget: "AI-Ready DACH-Ziel",
    tabs: {
      roadmap: "90-Tage Skill-Graph",
      radar: "Wöchentlicher KI-Radar",
      portfolio: "AI-Ready Portfolio",
    },
    missionHeading: "20-Minuten Praxis-Mission",
    artifactHeading: "Sichtbares Proof-of-Work-Ergebnis",
    toolsHeading: "Werkzeuge & Konzepte",
    dependsHeading: "Baut auf diesen Bausteinen auf",
    markDone: "Mission als erledigt markieren",
    markedDone: "Mission abgeschlossen",
    unlocked: "Bereit zum Start",
    prerequisiteHint: "Empfohlen nach Abschluss der Vorgänger-Nodes",
    radarIntro:
      "Kein Hype-Feed mit 100 neuen Tools pro Woche — nur die 3 relevanten Verschiebungen für exakt deinen Beruf inklusive 15-Minuten-Aktion.",
    radarAction: "15-Minuten-Aktion diese Woche",
    radarDone: "Umgesetzt",
    radarMark: "Als umgesetzt abhaken",
    digestTitle: "Wöchentlicher Berufs-Radar (E-Mail Prototyp)",
    digestDesc:
      "Jeden Montag 07:30 Uhr: 1 kurzes 3-Minuten-Briefing exklusiv für deine Rolle. Kein Spam, jederzeit abmeldbar.",
    digestPlaceholder: "name@beispiel.de",
    digestBtn: "Für meinen Beruf vormerken",
    digestSaved: "Gespeichert! Dein wöchentlicher Radar ist für diese Rolle vorgemerkt.",
    portfolioTitle: "Dein öffentliches Proof-of-Work-Profil (Vorschau)",
    portfolioDesc:
      "Statt 'ChatGPT-Kenntnisse' in den Lebenslauf zu schreiben, zeigst du abgeschlossene Praxis-Artefakte und verifizierte Skills.",
    nameLabel: "Dein Name",
    headlineLabel: "Positionierung / Zielrolle",
    copyLinkedIn: "LinkedIn-Update kopieren",
    copied: "Kopiert!",
    emptyPortfolio:
      "Schließe im Tab '90-Tage Skill-Graph' mindestens 1 Mission ab, um dein erstes Proof-of-Work-Artefakt hier freizuschalten.",
    resetProgress: "Fortschritt zurücksetzen",
    fullReportLink: "Berufs-Röntgen öffnen",
  },
  en: {
    eyebrow: "YOUR PERSONAL CAREER OS",
    roleLabel: "Active Career Track",
    readiness: "Live AI Readiness",
    missionsDone: "Missions Done",
    hoursInvested: "Hands-On Time",
    salaryTarget: "AI-Ready DACH Target",
    tabs: {
      roadmap: "90-Day Skill Graph",
      radar: "Weekly AI Radar",
      portfolio: "AI-Ready Portfolio",
    },
    missionHeading: "20-Minute Hands-On Mission",
    artifactHeading: "Tangible Proof-of-Work Output",
    toolsHeading: "Tools & Concepts",
    dependsHeading: "Builds on",
    markDone: "Mark Mission Completed",
    markedDone: "Mission Completed",
    unlocked: "Ready to start",
    prerequisiteHint: "Best tackled after completing earlier nodes",
    radarIntro:
      "Zero hype feeds with 100 random tools — only the 3 real shifts that actually impact your exact profession plus one 15-minute move.",
    radarAction: "15-Minute Action This Week",
    radarDone: "Done",
    radarMark: "Mark as applied",
    digestTitle: "Weekly Role Radar (Email Prototype)",
    digestDesc:
      "Every Monday 07:30: one 3-minute briefing filtered strictly to your profession. Zero fluff.",
    digestPlaceholder: "you@example.com",
    digestBtn: "Reserve Weekly Radar",
    digestSaved: "Saved! Your weekly radar is reserved for this role.",
    portfolioTitle: "Your Public Proof-of-Work Profile (Preview)",
    portfolioDesc:
      "Instead of writing 'AI skills' on a resume, prove real capability with completed workflow artifacts.",
    nameLabel: "Your Name",
    headlineLabel: "Positioning / Target Role",
    copyLinkedIn: "Copy LinkedIn Update",
    copied: "Copied!",
    emptyPortfolio:
      "Complete at least 1 mission in the '90-Day Skill Graph' tab to unlock your first Proof-of-Work artifact here.",
    resetProgress: "Reset progress",
    fullReportLink: "Open Role Report",
  },
  tr: {
    eyebrow: "KİŞİSEL KARİYER İŞLETİM SİSTEMİN",
    roleLabel: "Aktif Kariyer Yolu",
    readiness: "Canlı AI Hazırlık Skoru",
    missionsDone: "Tamamlanan Görev",
    hoursInvested: "Pratik Yatırım",
    salaryTarget: "AI-Ready DACH Hedefi",
    tabs: {
      roadmap: "90 Günlük Beceri Ağacı",
      radar: "Haftalık AI Radarı",
      portfolio: "AI-Ready Portföy",
    },
    missionHeading: "20 Dakikalık Pratik Görev",
    artifactHeading: "Somut Kanıt Çıktısı (Proof-of-Work)",
    toolsHeading: "Gerçek Araçlar & Kavramlar",
    dependsHeading: "Ön koşul düğümleri",
    markDone: "Görevi Tamamlandı İşaretle",
    markedDone: "Görev Tamamlandı",
    unlocked: "Başlamaya hazır",
    prerequisiteHint: "Önceki faz düğümlerinden sonra önerilir",
    radarIntro:
      "Her gün çıkan 100 gereksiz AI aracı gürültüsü yok — sadece senin mesleğini gerçekten etkileyen 3 gelişme ve 15 dakikalık net aksiyon.",
    radarAction: "Bu Haftanın 15 Dakikalık Aksiyonu",
    radarDone: "Uygulandı",
    radarMark: "Uyguladım olarak işaretle",
    digestTitle: "Haftalık Meslek Radarı (E-posta Prototipi)",
    digestDesc:
      "Her Pazartesi 07:30'da sadece kendi mesleğine özel 3 dakikalık sade özet. Sıfır gürültü.",
    digestPlaceholder: "ad@ornek.com",
    digestBtn: "Mesleğim İçin Kaydet",
    digestSaved: "Kaydedildi! Haftalık AI radarı bu meslek için işaretlendi.",
    portfolioTitle: "Açık Proof-of-Work Profilin (Önizleme)",
    portfolioDesc:
      "CV'ye 'ChatGPT biliyorum' yazmak yerine tamamladığın gerçek iş akışlarını ve kanıtlanabilir projeleri göster.",
    nameLabel: "Adın Soyadın",
    headlineLabel: "Konumlandırma / Hedef Rol",
    copyLinkedIn: "LinkedIn Paylaşım Metnini Kopyala",
    copied: "Kopyalandı!",
    emptyPortfolio:
      "İlk Proof-of-Work çıktını açmak için '90 Günlük Beceri Ağacı' sekmesinde en az 1 görevi tamamla.",
    resetProgress: "İlerlemeyi sıfırla",
    fullReportLink: "Meslek Röntgenini Aç",
  },
};

export function CareerHubClient() {
  const searchParams = useSearchParams();
  const queryRole = searchParams.get("role");

  const [locale, setLocale] = useState<HubLocale>("de");
  const [activeTab, setActiveTab] = useState<HubTab>("roadmap");
  const [roleSlug, setRoleSlug] = useState<string>(
    queryRole && ALL_AI_CAREER_ROLES.some((r) => r.slug === queryRole)
      ? queryRole
      : ALL_AI_CAREER_ROLES[0].slug
  );
  const [completedNodeIds, setCompletedNodeIds] = useState<string[]>([]);
  const [completedRadarIds, setCompletedRadarIds] = useState<string[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string>("Alex Weber");
  const [headline, setHeadline] = useState<string>("");
  const [radarEmail, setRadarEmail] = useState<string>("");
  const [emailSaved, setEmailSaved] = useState<boolean>(false);
  const [copiedLinkedIn, setCopiedLinkedIn] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  const c = HUB_COPY[locale];

  // Hydrate persisted state from localStorage cleanly on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(HUB_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedHubState>;
        if (
          !queryRole &&
          parsed.roleSlug &&
          ALL_AI_CAREER_ROLES.some((r) => r.slug === parsed.roleSlug)
        ) {
          setRoleSlug(parsed.roleSlug);
        }
        if (Array.isArray(parsed.completedNodeIds)) {
          setCompletedNodeIds(parsed.completedNodeIds);
        }
        if (Array.isArray(parsed.completedRadarIds)) {
          setCompletedRadarIds(parsed.completedRadarIds);
        }
        if (parsed.displayName) setDisplayName(parsed.displayName);
        if (parsed.headline) setHeadline(parsed.headline);
        if (parsed.radarEmail) {
          setRadarEmail(parsed.radarEmail);
          setEmailSaved(true);
        }
      }
    } catch {
      // ignore localStorage read issues
    }
    setHydrated(true);
  }, [queryRole]);

  const activeRole = useMemo(
    () =>
      ALL_AI_CAREER_ROLES.find((r) => r.slug === roleSlug) ||
      ALL_AI_CAREER_ROLES[0],
    [roleSlug]
  );

  // Sync selectedNodeId when role changes
  useEffect(() => {
    setSelectedNodeId((prev) => {
      if (prev && activeRole.skillRoadmap.some((n) => n.id === prev)) {
        return prev;
      }
      return activeRole.skillRoadmap[0]?.id || null;
    });
  }, [activeRole]);

  // Persist hub progress
  useEffect(() => {
    if (!hydrated) return;
    try {
      const existingRaw = localStorage.getItem(HUB_STORAGE_KEY);
      const existing: Partial<SavedHubState> = existingRaw
        ? JSON.parse(existingRaw)
        : {};
      const next: SavedHubState = {
        roleSlug,
        seniority: existing.seniority || "mid",
        selectedTaskIds: existing.selectedTaskIds || [],
        completedNodeIds,
        completedRadarIds,
        displayName,
        headline,
        radarEmail: emailSaved ? radarEmail : existing.radarEmail,
      };
      localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage write errors
    }
  }, [
    hydrated,
    roleSlug,
    completedNodeIds,
    completedRadarIds,
    displayName,
    headline,
    radarEmail,
    emailSaved,
  ]);

  const roleCompletedNodes = useMemo(
    () =>
      activeRole.skillRoadmap.filter((n) => completedNodeIds.includes(n.id)),
    [activeRole, completedNodeIds]
  );

  const selectedNode: SkillNode | undefined = useMemo(
    () =>
      activeRole.skillRoadmap.find((n) => n.id === selectedNodeId) ||
      activeRole.skillRoadmap[0],
    [activeRole, selectedNodeId]
  );

  // Dynamic AI-Readiness score climbs as missions & radar items are completed
  const baseReadiness = Math.max(28, 100 - activeRole.baseAutomationRisk);
  const completedCount = roleCompletedNodes.length;
  const totalNodes = activeRole.skillRoadmap.length;
  const radarDoneForRole = activeRole.weeklyRadar.filter((r) =>
    completedRadarIds.includes(r.id)
  ).length;
  const liveReadinessScore = Math.min(
    98,
    Math.round(
      baseReadiness +
        (completedCount / Math.max(1, totalNodes)) * (94 - baseReadiness) +
        radarDoneForRole * 1.5
    )
  );

  const completedHours = roleCompletedNodes.reduce(
    (sum, n) => sum + n.estimatedHours,
    0
  );
  const totalHours = activeRole.skillRoadmap.reduce(
    (sum, n) => sum + n.estimatedHours,
    0
  );

  const toggleNodeDone = (nodeId: string) => {
    setCompletedNodeIds((prev) =>
      prev.includes(nodeId)
        ? prev.filter((id) => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const toggleRadarDone = (radarId: string) => {
    setCompletedRadarIds((prev) =>
      prev.includes(radarId)
        ? prev.filter((id) => id !== radarId)
        : [...prev, radarId]
    );
  };

  const handleSaveDigestEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!radarEmail.trim() || !radarEmail.includes("@")) return;
    setEmailSaved(true);
  };

  const handleCopyLinkedInUpdate = async () => {
    const artifactLines = roleCompletedNodes
      .map((n) => `• ${pickText(n.proofOfWorkArtifact, locale)}`)
      .join("\n");
    const post =
      locale === "tr"
        ? `Son 90 günlük AI-Çağ Kariyer Planımda (${pickText(activeRole.title, locale)}) ${completedCount}/${totalNodes} pratik görevi tamamladım (AI-Readiness: ${liveReadinessScore}/100).\n\nÜretilen Somut Çıktılar:\n${artifactLines || "• İlk pratik misyon aktif"}\n\nKendi mesleğinin 2026 AI röntgenini çıkar: https://karrierebuch.app/berufe/${activeRole.slug}`
        : locale === "en"
        ? `Update on my 90-day AI-Era Career Roadmap (${pickText(activeRole.title, locale)}): ${completedCount}/${totalNodes} hands-on missions shipped (AI Readiness: ${liveReadinessScore}/100).\n\nProof-of-Work Artifacts:\n${artifactLines || "• Mission #1 in progress"}\n\nRun your own role X-Ray: https://karrierebuch.app/berufe/${activeRole.slug}`
        : `Update zu meinem 90-Tage KI-Karriere-Plan als ${pickText(activeRole.title, locale)}: ${completedCount}/${totalNodes} Praxis-Missionen abgeschlossen (AI-Readiness: ${liveReadinessScore}/100).\n\nKonkrete Proof-of-Work-Ergebnisse:\n${artifactLines || "• Erste Praxis-Mission gestartet"}\n\nEigenes Berufs-Röntgen testen: https://karrierebuch.app/berufe/${activeRole.slug}`;

    try {
      await navigator.clipboard.writeText(post);
      setCopiedLinkedIn(true);
      window.setTimeout(() => setCopiedLinkedIn(false), 2400);
    } catch {
      // ignore
    }
  };

  const phases: Array<1 | 2 | 3> = [1, 2, 3];

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#121211] bg-editorial-grid text-[#1C1917] dark:text-[#F5F5F4] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={setLocale}
        activePath="/hub"
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {/* Top Career Hub Header & Live KPI Strip */}
        <section className="rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-5 sm:p-7 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#E5322D]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{c.eyebrow}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1C1917] dark:text-white">
                {pickText(activeRole.title, locale)}
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
                {pickText(activeRole.shortSummary, locale)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="hub-role-select"
                  className="text-[10px] font-bold uppercase tracking-wider text-stone-400"
                >
                  {c.roleLabel}
                </label>
                <select
                  id="hub-role-select"
                  value={roleSlug}
                  onChange={(e) => setRoleSlug(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#121211] border border-stone-200 dark:border-stone-700 text-xs sm:text-sm font-bold text-[#1C1917] dark:text-white cursor-pointer focus:outline-none focus:border-[#E5322D]"
                >
                  {ALL_AI_CAREER_ROLES.map((role) => (
                    <option key={role.slug} value={role.slug}>
                      {role.badge} · {pickText(role.title, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <Link
                href={`/berufe/${activeRole.slug}`}
                className="sm:self-end px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-xs font-bold text-stone-700 dark:text-stone-200 inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{c.fullReportLink}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 4 Live Progress KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                {c.readiness}
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-black font-mono text-[#1C1917] dark:text-white">
                  {liveReadinessScore}
                </span>
                <span className="text-xs font-mono text-stone-400">/100</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${liveReadinessScore}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                {c.missionsDone}
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-black font-mono text-[#E5322D]">
                  {completedCount}
                </span>
                <span className="text-xs font-mono text-stone-400">
                  / {totalNodes}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-stone-500">
                Proof-of-Work Artefakte
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                {c.hoursInvested}
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-black font-mono text-[#1C1917] dark:text-white">
                  {completedHours}h
                </span>
                <span className="text-xs font-mono text-stone-400">
                  / {totalHours}h
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-stone-500">
                90-Tage Praxisplan
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/60">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                {c.salaryTarget}
              </span>
              <div className="mt-1 text-2xl sm:text-3xl font-black font-mono text-emerald-900 dark:text-emerald-300">
                {activeRole.dachSalaryAiReady}
              </div>
              <p className="mt-1.5 text-[11px] text-emerald-800/80 dark:text-emerald-400/80 font-semibold">
                {activeRole.salaryUpliftPct} vs. {activeRole.dachSalaryCurrent}
              </p>
            </div>
          </div>

          {/* Hub Workspace Tab Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200/80 dark:border-stone-800">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "roadmap", icon: Layers, label: c.tabs.roadmap },
                  { id: "radar", icon: Radio, label: c.tabs.radar },
                  { id: "portfolio", icon: UserCheck, label: c.tabs.portfolio },
                ] as Array<{ id: HubTab; icon: typeof Layers; label: string }>
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                      active
                        ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] shadow-xs"
                        : "bg-[#FAF9F5] dark:bg-[#141413] text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-800 hover:border-stone-300"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  const roleIds = new Set(
                    activeRole.skillRoadmap.map((n) => n.id)
                  );
                  setCompletedNodeIds((prev) =>
                    prev.filter((id) => !roleIds.has(id))
                  );
                }}
                className="text-[11px] font-semibold text-stone-400 hover:text-[#E5322D] inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{c.resetProgress}</span>
              </button>
            )}
          </div>
        </section>

        {/* TAB 1: Interactive 90-Day Skill Graph & Mission Inspector */}
        {activeTab === "roadmap" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: 3-Phase Interactive Skill Graph */}
            <div className="lg:col-span-7 space-y-4">
              {phases.map((phaseNum) => {
                const nodes = activeRole.skillRoadmap.filter(
                  (n) => n.phase === phaseNum
                );
                const meta = PHASE_TITLES[locale][phaseNum];
                return (
                  <div
                    key={phaseNum}
                    className="rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-5 space-y-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="px-2.5 py-1 rounded-lg bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] text-[10px] font-mono font-bold uppercase">
                          {meta.tag}
                        </span>
                        <h2 className="text-sm sm:text-base font-extrabold text-[#1C1917] dark:text-white">
                          {meta.title}
                        </h2>
                      </div>
                      <span className="text-[11px] font-mono text-stone-400">
                        {
                          nodes.filter((n) => completedNodeIds.includes(n.id))
                            .length
                        }
                        /{nodes.length}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {nodes.map((node) => {
                        const isDone = completedNodeIds.includes(node.id);
                        const isSelected = selectedNode?.id === node.id;
                        const prereqsMet = node.dependsOn.every((dep) =>
                          completedNodeIds.includes(dep)
                        );
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                              isSelected
                                ? "bg-[#FAF9F5] dark:bg-[#22201E] border-[#E5322D] ring-1 ring-[#E5322D]/25 shadow-sm"
                                : isDone
                                ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300/80 dark:border-emerald-800/60"
                                : "bg-[#FAF9F5]/60 dark:bg-[#141413] border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700"
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    isDone
                                      ? "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300"
                                      : prereqsMet
                                      ? "bg-stone-200/70 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
                                      : "bg-stone-100 dark:bg-stone-900 text-stone-400"
                                  }`}
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="w-3 h-3" />
                                  ) : prereqsMet ? (
                                    <Target className="w-3 h-3 text-[#E5322D]" />
                                  ) : (
                                    <Lock className="w-3 h-3" />
                                  )}
                                  <span>{pickText(node.impactLabel, locale)}</span>
                                </span>

                                <span className="text-[10px] font-mono text-stone-500 inline-flex items-center gap-0.5">
                                  <Clock className="w-3 h-3" />
                                  {node.estimatedHours}h
                                </span>
                              </div>

                              <h3 className="text-xs sm:text-sm font-extrabold text-[#1C1917] dark:text-stone-100 leading-snug">
                                {pickText(node.title, locale)}
                              </h3>
                            </div>

                            <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-stone-200/60 dark:border-stone-800">
                              {node.tools.slice(0, 3).map((tool) => (
                                <span
                                  key={tool}
                                  className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-[#181816] border border-stone-200/70 dark:border-stone-700 text-stone-600 dark:text-stone-400"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Sticky Mission Inspector Drawer */}
            {selectedNode && (
              <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-6 shadow-sm space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/40 text-[#E5322D] text-[10px] font-mono font-bold uppercase">
                      Phase {selectedNode.phase} ·{" "}
                      {PHASE_TITLES[locale][selectedNode.phase].tag}
                    </span>
                    <span className="text-xs font-mono font-bold text-stone-500">
                      ~{selectedNode.estimatedHours}h ·{" "}
                      {pickText(selectedNode.impactLabel, locale)}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-black tracking-tight text-[#1C1917] dark:text-white">
                    {pickText(selectedNode.title, locale)}
                  </h3>
                </div>

                {/* Hands-On Micro-Mission */}
                <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800 space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D] flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" />
                    <span>{c.missionHeading}</span>
                  </span>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed font-medium">
                    {pickText(selectedNode.microMission, locale)}
                  </p>
                </div>

                {/* Proof-of-Work Artifact */}
                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/60 space-y-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>{c.artifactHeading}</span>
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-200">
                    {pickText(selectedNode.proofOfWorkArtifact, locale)}
                  </p>
                </div>

                {/* Tools */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                    {c.toolsHeading}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNode.tools.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-mono font-semibold text-stone-700 dark:text-stone-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dependencies */}
                {selectedNode.dependsOn.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-stone-200/70 dark:border-stone-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                      {c.dependsHeading}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedNode.dependsOn.map((depId) => {
                        const depNode = activeRole.skillRoadmap.find(
                          (n) => n.id === depId
                        );
                        if (!depNode) return null;
                        const depDone = completedNodeIds.includes(depId);
                        return (
                          <button
                            key={depId}
                            type="button"
                            onClick={() => setSelectedNodeId(depId)}
                            className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border inline-flex items-center gap-1 cursor-pointer ${
                              depDone
                                ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300"
                                : "bg-stone-50 dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400"
                            }`}
                          >
                            {depDone && <Check className="w-3 h-3" />}
                            <span>{pickText(depNode.title, locale)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Complete Toggle CTA */}
                <button
                  type="button"
                  onClick={() => toggleNodeDone(selectedNode.id)}
                  className={`w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    completedNodeIds.includes(selectedNode.id)
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                      : "bg-[#E5322D] hover:bg-[#D42A25] text-white shadow-md"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {completedNodeIds.includes(selectedNode.id)
                      ? c.markedDone
                      : c.markDone}
                  </span>
                </button>
              </aside>
            )}
          </section>
        )}

        {/* TAB 2: Noise-Free Weekly AI Career Radar */}
        {activeTab === "radar" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                {c.radarIntro}
              </div>

              {activeRole.weeklyRadar.map((item) => {
                const isDone = completedRadarIds.includes(item.id);
                const levelCls =
                  item.impactLevel === "Kritisch"
                    ? "bg-rose-50 dark:bg-rose-950/40 text-[#E5322D] border-rose-200/80 dark:border-rose-900/60"
                    : item.impactLevel === "Hoch"
                    ? "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-900/60"
                    : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-900/60";
                return (
                  <article
                    key={item.id}
                    className="rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold text-stone-400">
                          {item.weekLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-[10px] font-bold text-stone-600 dark:text-stone-300">
                          {item.tag}
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${levelCls}`}
                      >
                        {item.impactLevel}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-black text-[#1C1917] dark:text-white leading-snug">
                        {pickText(item.title, locale)}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                        {pickText(item.summary, locale)}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D]">
                          {c.radarAction}
                        </span>
                        <p className="text-xs font-semibold text-[#1C1917] dark:text-stone-200 leading-relaxed">
                          {pickText(item.action15Min, locale)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleRadarDone(item.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isDone
                            ? "bg-emerald-600 text-white"
                            : "bg-white dark:bg-[#1E1D1B] border border-stone-300 dark:border-stone-700 hover:border-[#E5322D] text-[#1C1917] dark:text-stone-100"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{isDone ? c.radarDone : c.radarMark}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right: Weekly Role Radar Email Opt-in */}
            <aside className="lg:col-span-4 rounded-3xl bg-[#1C1917] dark:bg-[#0E0E0D] text-white p-6 space-y-4 border border-stone-800">
              <div className="w-10 h-10 rounded-2xl bg-[#E5322D]/20 border border-[#E5322D]/40 text-[#E5322D] flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-black">{c.digestTitle}</h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {c.digestDesc}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                <span className="text-stone-400 block text-[10px] uppercase font-mono">
                  Filter
                </span>
                <span className="font-bold text-white">
                  {pickText(activeRole.title, locale)}
                </span>
              </div>

              {emailSaved ? (
                <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{c.digestSaved}</span>
                </div>
              ) : (
                <form onSubmit={handleSaveDigestEmail} className="space-y-2.5">
                  <input
                    type="email"
                    required
                    value={radarEmail}
                    onChange={(e) => setRadarEmail(e.target.value)}
                    placeholder={c.digestPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-stone-400 focus:outline-none focus:border-[#E5322D]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    {c.digestBtn}
                  </button>
                </form>
              )}
            </aside>
          </section>
        )}

        {/* TAB 3: Live AI-Ready Proof-of-Work Portfolio Preview */}
        {activeTab === "portfolio" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Profile Customizer */}
            <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-6 space-y-4">
              <div className="space-y-1">
                <h2 className="text-base font-black text-[#1C1917] dark:text-white">
                  {c.portfolioTitle}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                  {c.portfolioDesc}
                </p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-stone-600 dark:text-stone-300 block">
                    {c.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200 dark:border-stone-700 text-sm font-semibold focus:outline-none focus:border-[#E5322D]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-stone-600 dark:text-stone-300 block">
                    {c.headlineLabel}
                  </label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder={`AI-Ready ${pickText(activeRole.title, locale)}`}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200 dark:border-stone-700 text-sm font-semibold focus:outline-none focus:border-[#E5322D]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyLinkedInUpdate}
                className="w-full py-3 px-4 rounded-xl bg-[#1C1917] dark:bg-stone-100 hover:bg-[#E5322D] dark:hover:bg-[#E5322D] text-white dark:text-[#1C1917] dark:hover:text-white font-extrabold text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copiedLinkedIn ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{c.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{c.copyLinkedIn}</span>
                  </>
                )}
              </button>
            </div>

            {/* Right: Live Shareable Public Card Preview */}
            <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/90 dark:border-stone-800 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-200/80 dark:border-stone-800">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <Award className="w-3.5 h-3.5" />
                    <span>
                      karrierebuch.app/@
                      {(displayName || "profil")
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-[#1C1917] dark:text-white">
                    {displayName || "KarriereBuch Profil"}
                  </h3>
                  <p className="text-sm font-semibold text-stone-600 dark:text-stone-300">
                    {headline || `AI-Ready ${pickText(activeRole.title, locale)}`}
                  </p>
                </div>

                <div className="px-4 py-3 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200 dark:border-stone-800 text-right shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                    AI-Readiness
                  </span>
                  <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                    {liveReadinessScore}/100
                  </span>
                </div>
              </div>

              {roleCompletedNodes.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-dashed border-stone-300 dark:border-stone-700 text-center space-y-3">
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
                    {c.emptyPortfolio}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("roadmap")}
                    className="px-4 py-2 rounded-xl bg-[#E5322D] text-white text-xs font-bold cursor-pointer"
                  >
                    {c.tabs.roadmap} →
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                    Verifizierte Proof-of-Work-Artefakte ({roleCompletedNodes.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {roleCompletedNodes.map((node) => (
                      <div
                        key={node.id}
                        className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#141413] border border-emerald-300/70 dark:border-emerald-900/60 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                          <span>✓ PHASE {node.phase}</span>
                          <span>{pickText(node.impactLabel, locale)}</span>
                        </div>
                        <p className="text-xs sm:text-sm font-extrabold text-[#1C1917] dark:text-white">
                          {pickText(node.proofOfWorkArtifact, locale)}
                        </p>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {node.tools.map((tool) => (
                            <span
                              key={tool}
                              className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-[#1C1B19] border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Bottom Bridge to Existing DACH Tools */}
        <section className="rounded-3xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>DACH Karriere- &amp; Studien-Werkzeuge</span>
            </span>
            <p className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-stone-100">
              Ergänze deinen 90-Tage-Plan mit Tarif-Gehaltsvergleich, Studiengängen &amp; offiziellen PDF-Vorlagen.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { href: "/gehaltsrechner", label: "Gehaltsrechner", icon: TrendingUp },
              { href: "/berufe", label: `Alle ${ALL_AI_CAREER_ROLES.length} Berufe-Reports`, icon: Sparkles },
              { href: "/studiengaenge", label: "700 Studiengänge", icon: Layers },
              { href: "/vorlagen", label: "DIN-5008 Vorlagen", icon: FileCheck2 },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3.5 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#141413] border border-stone-200/80 dark:border-stone-800 hover:border-[#E5322D] text-xs font-bold text-stone-700 dark:text-stone-200 inline-flex items-center gap-1.5 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-[#E5322D]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
