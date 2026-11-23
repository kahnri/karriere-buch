"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, Copy, RotateCcw } from "lucide-react";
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

const PHASE_META: Record<HubLocale, Record<1 | 2 | 3, string>> = {
  de: {
    1: "Tag 1–30 · Alltag & Workflows",
    2: "Tag 31–60 · Systeme & Hebel",
    3: "Tag 61–90 · Human Moat & Ownership",
  },
  en: {
    1: "Day 1–30 · Daily Workflows",
    2: "Day 31–60 · Systems & Leverage",
    3: "Day 61–90 · Human Moat & Ownership",
  },
  tr: {
    1: "Gün 1–30 · Günlük İş Akışları",
    2: "Gün 31–60 · Sistem & Kaldıraç",
    3: "Gün 61–90 · İnsan Kalesi & Sahiplik",
  },
};

const COPY: Record<
  HubLocale,
  {
    tabs: Record<HubTab, string>;
    readiness: string;
    missions: string;
    targetSalary: string;
    missionHeading: string;
    artifactHeading: string;
    toolsHeading: string;
    dependsHeading: string;
    markDone: string;
    markedDone: string;
    reset: string;
    fullReport: string;
    radarLead: string;
    radarAction: string;
    radarDone: string;
    radarMark: string;
    digestHeading: string;
    digestBody: string;
    digestBtn: string;
    digestSaved: string;
    nameLabel: string;
    headlineLabel: string;
    copyLinkedIn: string;
    copied: string;
    emptyPortfolio: string;
    artifactsHeading: string;
  }
> = {
  de: {
    tabs: {
      roadmap: "90-Tage-Plan",
      radar: "Wochen-Radar",
      portfolio: "Proof-of-Work Profil",
    },
    readiness: "Resilienz",
    missions: "erledigt",
    targetSalary: "AI-Ready Ziel",
    missionHeading: "20-Minuten Praxis-Mission",
    artifactHeading: "Sichtbares Ergebnis (Proof-of-Work)",
    toolsHeading: "Tools & Standards",
    dependsHeading: "Baut auf",
    markDone: "Als erledigt markieren",
    markedDone: "Erledigt",
    reset: "Zurücksetzen",
    fullReport: "Berufs-Report",
    radarLead:
      "Nur die 3 relevanten Verschiebungen für deine Rolle — ohne täglichen Tool-Lärm.",
    radarAction: "15-Minuten-Aktion",
    radarDone: "Umgesetzt",
    radarMark: "Abhaken",
    digestHeading: "Montags-Radar per E-Mail",
    digestBody:
      "Ein 3-Minuten-Briefing pro Woche exklusiv für diese Rolle. Prototyp-Vormerkung.",
    digestBtn: "Vormerken",
    digestSaved: "Vorgemerkt für diese Rolle.",
    nameLabel: "Name",
    headlineLabel: "Rolle / Positionierung",
    copyLinkedIn: "LinkedIn-Update kopieren",
    copied: "Kopiert",
    emptyPortfolio:
      "Schließe im 90-Tage-Plan mindestens eine Mission ab, um dein erstes Ergebnis hier anzuzeigen.",
    artifactsHeading: "Abgeschlossene Nachweise",
  },
  en: {
    tabs: {
      roadmap: "90-Day Plan",
      radar: "Weekly Radar",
      portfolio: "Proof-of-Work Profile",
    },
    readiness: "Resilience",
    missions: "done",
    targetSalary: "AI-Ready Target",
    missionHeading: "20-Minute Hands-On Mission",
    artifactHeading: "Tangible Output (Proof-of-Work)",
    toolsHeading: "Tools & Standards",
    dependsHeading: "Builds on",
    markDone: "Mark as completed",
    markedDone: "Completed",
    reset: "Reset",
    fullReport: "Role Report",
    radarLead:
      "Only the 3 real shifts affecting your exact role — zero daily hype.",
    radarAction: "15-minute move",
    radarDone: "Applied",
    radarMark: "Mark done",
    digestHeading: "Monday Radar via Email",
    digestBody:
      "One 3-minute briefing per week filtered strictly to this role.",
    digestBtn: "Reserve",
    digestSaved: "Reserved for this role.",
    nameLabel: "Name",
    headlineLabel: "Role / Positioning",
    copyLinkedIn: "Copy LinkedIn update",
    copied: "Copied",
    emptyPortfolio:
      "Complete at least one mission in the 90-Day Plan to display your first artifact here.",
    artifactsHeading: "Verified Artifacts",
  },
  tr: {
    tabs: {
      roadmap: "90 Günlük Plan",
      radar: "Haftalık Radar",
      portfolio: "Proof-of-Work Profil",
    },
    readiness: "Dayanıklılık",
    missions: "tamamlandı",
    targetSalary: "AI-Ready Hedef",
    missionHeading: "20 Dakikalık Pratik Görev",
    artifactHeading: "Somut Çıktı (Proof-of-Work)",
    toolsHeading: "Araçlar & Standartlar",
    dependsHeading: "Ön koşul",
    markDone: "Tamamlandı işaretle",
    markedDone: "Tamamlandı",
    reset: "Sıfırla",
    fullReport: "Meslek Raporu",
    radarLead:
      "Sadece senin mesleğini gerçekten etkileyen 3 gelişme — günlük gürültü yok.",
    radarAction: "15 dakikalık aksiyon",
    radarDone: "Uygulandı",
    radarMark: "İşaretle",
    digestHeading: "Pazartesi E-posta Radarı",
    digestBody:
      "Haftada 1 kez, 3 dakikalık ve sadece bu mesleğe özel özet.",
    digestBtn: "Kaydet",
    digestSaved: "Bu meslek için kaydedildi.",
    nameLabel: "Ad Soyad",
    headlineLabel: "Rol / Konumlandırma",
    copyLinkedIn: "LinkedIn metnini kopyala",
    copied: "Kopyalandı",
    emptyPortfolio:
      "İlk somut çıktını burada görmek için 90 Günlük Plan'da en az 1 görevi tamamla.",
    artifactsHeading: "Tamamlanan Kanıtlar",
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
  const [copied, setCopied] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  const c = COPY[locale];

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
      // ignore
    }
    setHydrated(true);
  }, [queryRole]);

  const activeRole = useMemo(
    () =>
      ALL_AI_CAREER_ROLES.find((r) => r.slug === roleSlug) ||
      ALL_AI_CAREER_ROLES[0],
    [roleSlug]
  );

  useEffect(() => {
    setSelectedNodeId((prev) => {
      if (prev && activeRole.skillRoadmap.some((n) => n.id === prev)) {
        return prev;
      }
      return activeRole.skillRoadmap[0]?.id || null;
    });
  }, [activeRole]);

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
      // ignore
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
    () => activeRole.skillRoadmap.filter((n) => completedNodeIds.includes(n.id)),
    [activeRole, completedNodeIds]
  );

  const selectedNode: SkillNode | undefined = useMemo(
    () =>
      activeRole.skillRoadmap.find((n) => n.id === selectedNodeId) ||
      activeRole.skillRoadmap[0],
    [activeRole, selectedNodeId]
  );

  const baseReadiness = Math.max(28, 100 - activeRole.baseAutomationRisk);
  const completedCount = roleCompletedNodes.length;
  const totalNodes = activeRole.skillRoadmap.length;
  const liveScore = Math.min(
    98,
    Math.round(
      baseReadiness +
        (completedCount / Math.max(1, totalNodes)) * (94 - baseReadiness)
    )
  );

  const toggleNode = (id: string) => {
    setCompletedNodeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleRadar = (id: string) => {
    setCompletedRadarIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleCopyLinkedIn = async () => {
    const lines = roleCompletedNodes
      .map((n) => `– ${pickText(n.proofOfWorkArtifact, locale)}`)
      .join("\n");
    const text = `${pickText(activeRole.title, locale)} · 90-Tage-Fortschritt (${completedCount}/${totalNodes}, Resilienz ${liveScore}/100)\n\n${lines}\n\nhttps://karrierebuch.app/berufe/${activeRole.slug}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#10100F] text-[#141413] dark:text-[#F2F1ED] font-sans">
      <CareerHubNavbar
        locale={locale}
        onLocaleChange={setLocale}
        activePath="/hub"
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
        {/* Clean Document Header — Zero Dashboard Bloat */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                {activeRole.badge} · {c.targetSalary}: {activeRole.dachSalaryAiReady}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#141413] dark:text-white">
                {pickText(activeRole.title, locale)}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Beruf wählen"
                value={roleSlug}
                onChange={(e) => setRoleSlug(e.target.value)}
                className="h-9 px-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-xs font-medium text-[#141413] dark:text-white cursor-pointer focus:outline-none focus:border-[#141413]"
              >
                {ALL_AI_CAREER_ROLES.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {pickText(r.title, locale)}
                  </option>
                ))}
              </select>

              <Link
                href={`/berufe/${activeRole.slug}`}
                className="text-xs font-medium text-stone-500 hover:text-[#141413] dark:hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                <span>{c.fullReport}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Single Quiet Progress Bar + Inline Metrics */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-stone-500">
              <span>
                {c.readiness}:{" "}
                <strong className="text-[#141413] dark:text-white">
                  {liveScore}/100
                </strong>
              </span>
              <div className="flex items-center gap-4">
                <span>
                  {completedCount}/{totalNodes} {c.missions}
                </span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const ids = new Set(activeRole.skillRoadmap.map((n) => n.id));
                      setCompletedNodeIds((prev) => prev.filter((id) => !ids.has(id)));
                    }}
                    className="inline-flex items-center gap-1 text-stone-400 hover:text-[#D92D20] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{c.reset}</span>
                  </button>
                )}
              </div>
            </div>
            <div className="h-1 w-full bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#141413] dark:bg-stone-100 transition-all duration-300"
                style={{ width: `${liveScore}%` }}
              />
            </div>
          </div>

          {/* Understated Underline Tab Bar */}
          <div className="flex items-center gap-6 border-b border-stone-200 dark:border-stone-800 text-sm">
            {(["roadmap", "radar", "portfolio"] as HubTab[]).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 -mb-px border-b-2 transition-colors cursor-pointer ${
                    active
                      ? "border-[#141413] dark:border-white text-[#141413] dark:text-white font-medium"
                      : "border-transparent text-stone-500 hover:text-[#141413] dark:hover:text-white"
                  }`}
                >
                  {c.tabs[tab]}
                </button>
              );
            })}
          </div>
        </section>

        {/* TAB 1: Clean Linear/Notion Split Plan */}
        {activeTab === "roadmap" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Flat Grouped Checklist (Zero Card Soup) */}
            <div className="lg:col-span-6 space-y-7">
              {([1, 2, 3] as Array<1 | 2 | 3>).map((phaseNum) => {
                const nodes = activeRole.skillRoadmap.filter(
                  (n) => n.phase === phaseNum
                );
                return (
                  <div key={phaseNum} className="space-y-2">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-stone-400">
                      {PHASE_META[locale][phaseNum]}
                    </p>
                    <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
                      {nodes.map((node) => {
                        const done = completedNodeIds.includes(node.id);
                        const selected = selectedNode?.id === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            className={`w-full py-3.5 px-2.5 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                              selected
                                ? "bg-white dark:bg-[#171715]"
                                : "hover:bg-stone-100/70 dark:hover:bg-stone-900/40"
                            }`}
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <span
                                className={`mt-0.5 w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 ${
                                  done
                                    ? "bg-[#141413] dark:bg-stone-100 border-[#141413] dark:border-stone-100 text-white dark:text-[#141413]"
                                    : selected
                                    ? "border-[#D92D20]"
                                    : "border-stone-300 dark:border-stone-700"
                                }`}
                              >
                                {done && <Check className="w-3 h-3 stroke-[2.5]" />}
                              </span>
                              <div className="min-w-0">
                                <span
                                  className={`text-sm block leading-snug ${
                                    done
                                      ? "line-through text-stone-400"
                                      : selected
                                      ? "font-semibold text-[#141413] dark:text-white"
                                      : "font-medium text-stone-700 dark:text-stone-200"
                                  }`}
                                >
                                  {pickText(node.title, locale)}
                                </span>
                                <span className="text-[11px] font-mono text-stone-400">
                                  {pickText(node.impactLabel, locale)} · ~{node.estimatedHours}h
                                </span>
                              </div>
                            </div>
                            {selected && (
                              <span className="text-xs font-mono text-[#D92D20] shrink-0">
                                →
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Calm Editorial Reading Sheet */}
            {selectedNode && (
              <aside className="lg:col-span-6 lg:sticky lg:top-20 bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="space-y-2 pb-5 border-b border-stone-200 dark:border-stone-800">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-stone-400">
                    {PHASE_META[locale][selectedNode.phase]} · ~{selectedNode.estimatedHours}h
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-[#141413] dark:text-white">
                    {pickText(selectedNode.title, locale)}
                  </h2>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#D92D20]">
                    {c.missionHeading}
                  </p>
                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {pickText(selectedNode.microMission, locale)}
                  </p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    {c.artifactHeading}
                  </p>
                  <p className="text-sm font-medium text-[#141413] dark:text-white">
                    {pickText(selectedNode.proofOfWorkArtifact, locale)}
                  </p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    {c.toolsHeading}
                  </p>
                  <p className="text-xs font-mono text-stone-600 dark:text-stone-300">
                    {selectedNode.tools.join("  ·  ")}
                  </p>
                </div>

                {selectedNode.dependsOn.length > 0 && (
                  <div className="space-y-1.5 pt-4 border-t border-stone-200 dark:border-stone-800">
                    <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                      {c.dependsHeading}
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs">
                      {selectedNode.dependsOn.map((depId) => {
                        const dep = activeRole.skillRoadmap.find(
                          (n) => n.id === depId
                        );
                        if (!dep) return null;
                        return (
                          <button
                            key={depId}
                            type="button"
                            onClick={() => setSelectedNodeId(depId)}
                            className="underline underline-offset-4 text-stone-600 dark:text-stone-300 hover:text-[#D92D20] cursor-pointer"
                          >
                            {pickText(dep.title, locale)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => toggleNode(selectedNode.id)}
                    className={`w-full py-3 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      completedNodeIds.includes(selectedNode.id)
                        ? "bg-stone-100 dark:bg-stone-800 text-[#141413] dark:text-white border border-stone-300 dark:border-stone-700"
                        : "bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {completedNodeIds.includes(selectedNode.id)
                        ? c.markedDone
                        : c.markDone}
                    </span>
                  </button>
                </div>
              </aside>
            )}
          </section>
        )}

        {/* TAB 2: Publication-Style Calm Weekly Radar */}
        {activeTab === "radar" && (
          <section className="max-w-3xl space-y-8">
            <p className="text-sm text-stone-600 dark:text-stone-400">
              {c.radarLead}
            </p>

            <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
              {activeRole.weeklyRadar.map((item) => {
                const done = completedRadarIds.includes(item.id);
                return (
                  <article key={item.id} className="py-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-stone-400">
                      <span>
                        {item.weekLabel} · {item.tag}
                      </span>
                      <span
                        className={
                          item.impactLevel === "Kritisch"
                            ? "text-[#D92D20] font-semibold"
                            : ""
                        }
                      >
                        {item.impactLevel}
                      </span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#141413] dark:text-white">
                      {pickText(item.title, locale)}
                    </h2>

                    <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      {pickText(item.summary, locale)}
                    </p>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs text-[#141413] dark:text-stone-200">
                        <span className="font-mono uppercase text-stone-400 mr-2">
                          {c.radarAction}:
                        </span>
                        {pickText(item.action15Min, locale)}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleRadar(item.id)}
                        className={`text-xs font-medium px-3 py-1.5 rounded-md border shrink-0 transition-colors cursor-pointer ${
                          done
                            ? "bg-[#141413] dark:bg-stone-100 text-white dark:text-[#141413] border-[#141413] dark:border-stone-100"
                            : "border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-[#141413]"
                        }`}
                      >
                        {done ? `✓ ${c.radarDone}` : c.radarMark}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Minimal Email Radar Signup */}
            <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-semibold text-[#141413] dark:text-white">
                {c.digestHeading}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {c.digestBody}
              </p>
              {emailSaved ? (
                <p className="text-xs font-mono text-[#141413] dark:text-stone-200 pt-1">
                  ✓ {c.digestSaved} ({radarEmail})
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (radarEmail.includes("@")) setEmailSaved(true);
                  }}
                  className="flex flex-col sm:flex-row gap-2 pt-1"
                >
                  <input
                    type="email"
                    required
                    value={radarEmail}
                    onChange={(e) => setRadarEmail(e.target.value)}
                    placeholder="name@beispiel.de"
                    className="flex-1 h-10 px-3 rounded-lg bg-[#FAF9F6] dark:bg-[#10100F] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
                  />
                  <button
                    type="submit"
                    className="h-10 px-5 rounded-lg bg-[#141413] dark:bg-stone-100 hover:bg-[#D92D20] dark:hover:bg-[#D92D20] text-white dark:text-[#141413] dark:hover:text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    {c.digestBtn}
                  </button>
                </form>
              )}
            </div>
          </section>
        )}

        {/* TAB 3: Read.cv-Style Clean Proof-of-Work Sheet */}
        {activeTab === "portfolio" && (
          <section className="max-w-3xl space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-stone-500 block">
                  {c.nameLabel}
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-stone-500 block">
                  {c.headlineLabel}
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder={`AI-Ready ${pickText(activeRole.title, locale)}`}
                  className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#171715] border border-stone-300 dark:border-stone-700 text-sm focus:outline-none focus:border-[#141413]"
                />
              </div>
            </div>

            <div className="bg-white dark:bg-[#171715] border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] dark:text-white">
                    {displayName || "Profil"}
                  </h2>
                  <p className="text-sm text-stone-500 mt-0.5">
                    {headline || `AI-Ready ${pickText(activeRole.title, locale)}`}
                  </p>
                </div>
                <span className="font-mono text-xs text-stone-500">
                  {c.readiness}:{" "}
                  <strong className="text-[#141413] dark:text-white">
                    {liveScore}/100
                  </strong>
                </span>
              </div>

              {roleCompletedNodes.length === 0 ? (
                <div className="py-6 text-sm text-stone-500 space-y-3">
                  <p>{c.emptyPortfolio}</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("roadmap")}
                    className="text-xs font-medium text-[#D92D20] underline underline-offset-4 cursor-pointer"
                  >
                    {c.tabs.roadmap} →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    {c.artifactsHeading} ({roleCompletedNodes.length})
                  </p>
                  <div className="divide-y divide-stone-200 dark:divide-stone-800 border-t border-stone-200 dark:border-stone-800">
                    {roleCompletedNodes.map((node) => (
                      <div
                        key={node.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <span className="text-sm font-medium text-[#141413] dark:text-white">
                          {pickText(node.proofOfWorkArtifact, locale)}
                        </span>
                        <span className="text-xs font-mono text-stone-400">
                          {node.tools.join(" · ")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-stone-400">
                  karrierebuch.app/@
                  {(displayName || "profil")
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}
                </span>
                <button
                  type="button"
                  onClick={handleCopyLinkedIn}
                  className="text-xs font-medium text-[#141413] dark:text-white hover:text-[#D92D20] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? c.copied : c.copyLinkedIn}</span>
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
