"use client";

import React, { useState, useMemo } from "react";
import {
  X,
  Crown,
  Sparkles,
  BarChart3,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertCircle,
  Clock,
  Download,
  Copy,
  Check,
  Building2,
  MapPin,
  FileCheck,
  ChevronRight,
  ShieldAlert,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";
import { CurriculumDataset, CareerTarget, PlannedModule, Module } from "@/types/curriculum";
import { Translations } from "@/locales";
import { useAuth } from "@/context/AuthContext";
import { isModuleEligibleForProfile } from "@/utils/planner";
import { exportIndustryAuditPdf } from "@/utils/pdfExport";

interface IndustryAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentDataset: CurriculumDataset;
  careers: CareerTarget[];
  selectedCareerId: string;
  onSelectCareer: (id: string) => void;
  selectedProfile?: string;
  onSelectProfile?: (profile: string) => void;
  plan: PlannedModule[];
  isPremium: boolean;
  onRequirePremium: (context: "career" | "filters" | "general") => void;
  onInspectModule?: (modId: string) => void;
  t: Translations;
}

export function IndustryAnalysisModal({
  isOpen,
  onClose,
  currentDataset,
  careers,
  selectedCareerId,
  onSelectCareer,
  selectedProfile,
  onSelectProfile,
  plan,
  isPremium,
  onRequirePremium,
  onInspectModule,
  t,
}: IndustryAnalysisModalProps) {
  const { upgradePlan } = useAuth();
  const [activeTab, setActiveTab] = useState<"skills" | "market" | "recommendations" | "cv">("skills");
  const [isCopied, setIsCopied] = useState(false);

  // Active career target
  const activeCareer = useMemo(() => {
    return careers.find((c) => c.id === selectedCareerId) || careers[0] || null;
  }, [careers, selectedCareerId]);

  // Available profiles and active specialization (Schwerpunkt)
  const profileNames = useMemo(() => {
    return Object.keys(currentDataset.profiles || {});
  }, [currentDataset]);

  const activeProfile = selectedProfile || profileNames[0] || "";

  // All handbook modules lookup
  const allModules = useMemo(() => {
    return [...(currentDataset.core_mandatory || []), ...(currentDataset.modules || [])];
  }, [currentDataset]);

  // Modules belonging to the currently selected Schwerpunkt
  const profileModuleIdSet = useMemo(() => {
    const set = new Set<string>();
    for (const m of allModules) {
      if (isModuleEligibleForProfile(m, activeProfile, currentDataset)) {
        set.add(m.id);
      }
    }
    return set;
  }, [currentDataset, activeProfile, allModules]);

  // Planned modules lookup
  const plannedMap = useMemo(() => {
    const map = new Map<string, Module>();
    for (const p of plan) {
      map.set(p.module_id, p.module);
    }
    return map;
  }, [plan]);

  // Skill gap matching logic (incorporating active Schwerpunkt)
  const skillAnalysis = useMemo(() => {
    if (!activeCareer) return [];

    const results: {
      skill: string;
      status: "acquired" | "in_handbook" | "industry_gap";
      matchedModule?: Module;
      isFromProfile?: boolean;
    }[] = [];

    for (const skill of activeCareer.target_skills || []) {
      const sLower = skill.toLowerCase();

      // 1. Check if planned modules cover it
      let foundInPlan: Module | undefined;
      for (const m of plannedMap.values()) {
        const titleLower = m.title.toLowerCase();
        const tagsLower = (m.career_tags || []).map((t) => t.toLowerCase());
        const compLower = (m.competencies || "").toLowerCase();

        if (titleLower.includes(sLower) || tagsLower.includes(sLower) || compLower.includes(sLower)) {
          foundInPlan = m;
          break;
        }
      }

      if (foundInPlan) {
        results.push({
          skill,
          status: "acquired",
          matchedModule: foundInPlan,
          isFromProfile: profileModuleIdSet.has(foundInPlan.id),
        });
        continue;
      }

      // 2. Check if an elective in the handbook covers it
      // STRICT SCHWERPUNKT ENFORCEMENT:
      // Only modules that are strictly eligible for activeProfile are considered!
      let foundInHandbook: Module | undefined;
      for (const m of allModules) {
        if (plannedMap.has(m.id)) continue;
        if (!isModuleEligibleForProfile(m, activeProfile, currentDataset)) continue;

        const titleLower = m.title.toLowerCase();
        const tagsLower = (m.career_tags || []).map((t) => t.toLowerCase());
        const compLower = (m.competencies || "").toLowerCase();

        if (titleLower.includes(sLower) || tagsLower.includes(sLower) || compLower.includes(sLower)) {
          foundInHandbook = m;
          break;
        }
      }

      if (foundInHandbook) {
        results.push({
          skill,
          status: "in_handbook",
          matchedModule: foundInHandbook,
          isFromProfile: profileModuleIdSet.has(foundInHandbook.id),
        });
      } else {
        results.push({ skill, status: "industry_gap" });
      }
    }

    return results;
  }, [activeCareer, plannedMap, allModules, profileModuleIdSet, activeProfile, currentDataset]);

  // Synergy analysis between chosen Schwerpunkt and Target Career
  const {
    synergyTier,
    specializationBonusPercent,
    salaryPremiumText,
    skillsInProfileCount,
  } = useMemo(() => {
    if (!activeCareer) {
      return {
        synergyTier: "low" as const,
        specializationBonusPercent: 0,
        salaryPremiumText: "Standard-Einstiegsgehalt",
        skillsInProfileCount: 0,
      };
    }

    // Check if active profile matches recommended profiles in the career
    const isDirectlyRecommended = (activeCareer.recommended_profiles || []).some(
      (rp) =>
        rp.toLowerCase().includes(activeProfile.toLowerCase()) ||
        activeProfile.toLowerCase().includes(rp.toLowerCase())
    );

    // Count skills that can be covered by the active profile's modules
    const matchedSkills = skillAnalysis.filter(
      (s) => s.matchedModule && profileModuleIdSet.has(s.matchedModule.id)
    ).length;

    let tier: "high" | "moderate" | "low" = "low";
    let bonus = 0;
    let salaryPremium = "";

    if (isDirectlyRecommended || matchedSkills >= 3) {
      tier = "high";
      bonus = 8;
      salaryPremium = "+€4.500 - €7.500 / Jahr";
    } else if (matchedSkills >= 1 || profileModuleIdSet.size > 0) {
      tier = "moderate";
      bonus = 4;
      salaryPremium = "+€2.000 - €4.000 / Jahr";
    } else {
      tier = "low";
      bonus = 0;
      salaryPremium = "Standard";
    }

    return {
      synergyTier: tier,
      specializationBonusPercent: bonus,
      salaryPremiumText: salaryPremium,
      skillsInProfileCount: matchedSkills,
    };
  }, [activeCareer, activeProfile, skillAnalysis, profileModuleIdSet]);

  // Readiness calculation (combines curriculum progress + specialization bonus)
  const { readinessScore, acquiredCount, inHandbookCount, gapCount } = useMemo(() => {
    if (!skillAnalysis || skillAnalysis.length === 0) {
      return { readinessScore: 65, acquiredCount: 0, inHandbookCount: 0, gapCount: 0 };
    }

    const acquired = skillAnalysis.filter((s) => s.status === "acquired").length;
    const inHandbook = skillAnalysis.filter((s) => s.status === "in_handbook").length;
    const gap = skillAnalysis.filter((s) => s.status === "industry_gap").length;

    // Base score from planned courses + partial potential from available handbook courses + specialization bonus
    const base = Math.round((acquired / skillAnalysis.length) * 75);
    const planCredits = plan.reduce((acc, p) => acc + (p.module?.credits || 5), 0);
    const creditBonus = Math.min(15, Math.round((planCredits / 90) * 15));
    const score = Math.min(98, Math.max(35, base + creditBonus + specializationBonusPercent));

    return {
      readinessScore: score,
      acquiredCount: acquired,
      inHandbookCount: inHandbook,
      gapCount: gap,
    };
  }, [skillAnalysis, plan, specializationBonusPercent]);

  // ATS Bullet points generator tailored with activeProfile and activeCareer
  const generatedCvPoints = useMemo(() => {
    if (!activeCareer) return [];
    const plannedTitles = plan.slice(0, 4).map((p) => p.module.title);
    return [
      `Spezialisierte Studienvertiefung im Schwerpunkt "${activeProfile}" mit gezielter Ausrichtung auf "${activeCareer.title}" und Fokus auf ${activeCareer.target_skills.slice(0, 3).join(", ")}.`,
      `Fundierte akademische und praktische Projektarbeit in den Schlüsselmodulen: ${plannedTitles.join(", ")}.`,
      `Praxiserprobte Kenntnisse in ${activeCareer.target_skills.slice(3, 6).join(", ")} gemäß aktuellem Bologna-ECTS-Standard.`,
      `Erfolgreiche Einhaltung aller universitären Modulprüfungen und Schwerpunkt-Arbeitslastanforderungen nach DACH-Industriestandards.`,
    ];
  }, [activeCareer, activeProfile, plan]);

  const handleCopyCv = () => {
    const text = generatedCvPoints.join("\n• ");
    navigator.clipboard.writeText("• " + text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleExportReport = () => {
    if (!activeCareer) return;

    // Filter recommended modules strictly by activeProfile
    const recommendedList = skillAnalysis
      .filter((s) => s.status === "in_handbook" && s.matchedModule && isModuleEligibleForProfile(s.matchedModule, activeProfile, currentDataset))
      .map((s) => ({
        id: s.matchedModule!.id,
        title: s.matchedModule!.title,
        credits: s.matchedModule!.credits,
        skill: s.skill,
        isFromProfile: true,
      }));

    exportIndustryAuditPdf({
      programUniversity: currentDataset.program.university,
      programDegree: currentDataset.program.degree,
      selectedProfile: activeProfile,
      careerTitle: activeCareer.title,
      careerDescription: activeCareer.description,
      synergyTier,
      synergyTitle:
        synergyTier === "high"
          ? t.industry.synergyHigh
          : synergyTier === "moderate"
          ? t.industry.synergyModerate
          : t.industry.synergyLow,
      specializationBonusPercent,
      salaryPremiumText,
      salaryRange: activeCareer.salary_range_dach || "€58.000 - €74.000 / Jahr",
      marketDemand:
        activeCareer.market_demand_level === "Very High"
          ? "Sehr hohe Nachfrage (Dringender Bedarf)"
          : "Stabile & wachsende Nachfrage",
      hiringLocations: activeCareer.hiring_locations || ["München", "Stuttgart", "Berlin", "Zürich", "Wien"],
      certifications: activeCareer.top_certifications || ["Six Sigma", "AWS Cloud", "Scrum Master"],
      readinessScore,
      acquiredCount,
      inHandbookCount,
      gapCount,
      totalSkillsCount: skillAnalysis.length,
      skillAnalysis: skillAnalysis.map((s) => ({
        skill: s.skill,
        status: s.status,
        matchedModule: s.matchedModule
          ? {
              id: s.matchedModule.id,
              title: s.matchedModule.title,
              credits: s.matchedModule.credits,
            }
          : undefined,
        isFromProfile: s.isFromProfile,
      })),
      plannedModules: plan.map((p) => ({
        id: p.module_id,
        title: p.module.title,
        credits: p.module.credits,
        semester: p.semester,
      })),
      recommendedModules: recommendedList,
      cvBulletPoints: generatedCvPoints,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-[#141414] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Top Header Bar */}
        <div className="p-5 sm:p-6 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400/90 text-amber-950 flex items-center justify-center shadow-xs border border-amber-300 shrink-0">
              <BarChart3 className="w-5 h-5 text-amber-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-base sm:text-lg tracking-tight text-[#121212] dark:text-white">
                  {t.industry.modalTitle}
                </h2>
                <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 tracking-wider shadow-2xs">
                  {t.industry.modalBadge}
                </span>
              </div>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                {t.industry.detectedMajorLabel} {currentDataset.program.university} • {currentDataset.program.degree}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-end sm:self-auto">
            {/* Career Switcher in Modal */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] shadow-2xs">
              <span className="text-[10px] text-[#737373] dark:text-[#A3A3A3] uppercase font-bold hidden sm:inline">
                {t.industry.targetRoleLabel}
              </span>
              <select
                value={selectedCareerId}
                onChange={(e) => onSelectCareer(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] focus:outline-none cursor-pointer max-w-[170px] truncate"
              >
                {careers.map((c) => (
                  <option key={c.id} value={c.id} className="bg-white dark:bg-[#202020] text-[#121212] dark:text-[#F5F5F5]">
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Schwerpunkt Switcher in Modal */}
            {profileNames.length > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#333333] shadow-2xs">
                <span className="text-[10px] text-[#737373] dark:text-[#A3A3A3] uppercase font-bold hidden sm:inline">
                  {t.industry.specializationLabel}
                </span>
                {onSelectProfile ? (
                  <select
                    value={activeProfile}
                    onChange={(e) => onSelectProfile(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] focus:outline-none cursor-pointer max-w-[170px] truncate"
                  >
                    {profileNames.map((p) => (
                      <option key={p} value={p} className="bg-white dark:bg-[#202020] text-[#121212] dark:text-[#F5F5F5]">
                        {p}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="text-xs font-semibold text-[#121212] dark:text-[#F5F5F5] max-w-[170px] truncate">
                    {activeProfile}
                  </span>
                )}
              </div>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content */}
        <div className="relative flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* FREE TIER LOCKED OVERLAY */}
          {!isPremium && (
            <div className="absolute inset-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
              <div className="max-w-md p-6 rounded-3xl bg-white dark:bg-[#1A1A1A] border-2 border-[#121212] dark:border-[#444444] shadow-2xl space-y-5">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center shadow-xs border border-amber-300">
                  <Crown className="w-6 h-6 text-amber-950" />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 tracking-wider">
                    {t.premium.badgePro} EXKLUSIV
                  </span>
                  <h3 className="font-extrabold text-lg text-[#121212] dark:text-white tracking-tight">
                    {t.industry.lockedTeaserTitle}
                  </h3>
                  <p className="text-xs text-[#555555] dark:text-[#A3A3A3] leading-relaxed">
                    {t.industry.lockedTeaserDesc}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => onRequirePremium("general")}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#262626] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold transition-all shadow-md active:scale-[0.99] cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400 dark:text-amber-500" />
                    <span>{t.industry.unlockBtn}</span>
                    <ArrowUpRight className="w-4 h-4 text-white/80 dark:text-[#121212]/80" />
                  </button>

                  <button
                    onClick={() => upgradePlan("semester")}
                    className="w-full py-2 text-[11px] font-semibold text-amber-900 dark:text-amber-300 hover:text-amber-950 dark:hover:text-amber-200 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.industry.devBypass}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* READINESS SCORE SUMMARY CARD */}
          <div className="rounded-2xl bg-[#F8F6F0] border border-[#E6E0D2] p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#121212]" />
                  <h3 className="font-bold text-sm text-[#121212]">{t.industry.readinessScoreTitle}</h3>
                </div>
                <p className="text-xs text-[#666666] max-w-lg leading-relaxed">
                  {t.industry.readinessScoreSub}
                </p>
              </div>

              {/* Big Score Gauge */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-3xl font-black text-[#121212] tracking-tight font-mono">
                    {readinessScore}%
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700">
                    {readinessScore >= 75
                      ? t.industry.statusHigh
                      : readinessScore >= 50
                      ? t.industry.statusModerate
                      : t.industry.statusLow}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#E6E0D2] flex items-center justify-center shadow-2xs">
                  <Award className="w-6 h-6 text-amber-500" />
                </div>
              </div>
            </div>

            {/* Schwerpunkt Synergy Indicator */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-white border border-[#E6E0D2]">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-3 h-3 rounded-full shrink-0 ${
                    synergyTier === "high"
                      ? "bg-emerald-500 ring-4 ring-emerald-100 animate-pulse"
                      : synergyTier === "moderate"
                      ? "bg-amber-500 ring-4 ring-amber-100"
                      : "bg-zinc-400"
                  }`}
                />
                <div>
                  <p className="text-[10px] text-[#737373] uppercase font-bold">
                    {t.industry.specializationSynergyTitle}
                  </p>
                  <p className="text-xs font-bold text-[#121212]">
                    <span className="text-[#121212] font-extrabold">{activeProfile}</span>
                    {" ⇄ "}
                    <span
                      className={
                        synergyTier === "high"
                          ? "text-emerald-700 font-extrabold"
                          : synergyTier === "moderate"
                          ? "text-amber-800 font-bold"
                          : "text-[#737373]"
                      }
                    >
                      {synergyTier === "high"
                        ? t.industry.synergyHigh
                        : synergyTier === "moderate"
                        ? t.industry.synergyModerate
                        : t.industry.synergyLow}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                {specializationBonusPercent > 0 && (
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-300 text-[10px] font-bold text-emerald-900 shadow-2xs">
                    {t.industry.specializationBonusBadge} +{specializationBonusPercent}%
                  </span>
                )}
                <span className="text-[10px] text-[#737373] font-medium hidden md:inline">
                  ({profileModuleIdSet.size} {t.industry.specializationModulesCount})
                </span>
              </div>
            </div>

            {/* Quick Stat Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#E6E0D2]">
              <div className="p-3 rounded-xl bg-white border border-[#E6E0D2] text-center">
                <p className="text-[10px] text-[#737373] uppercase font-bold">{t.industry.statCoveredSkills}</p>
                <p className="text-sm font-bold text-emerald-700 font-mono mt-0.5">
                  {acquiredCount} / {skillAnalysis.length}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E6E0D2] text-center">
                <p className="text-[10px] text-[#737373] uppercase font-bold">{t.industry.statusInHandbook}</p>
                <p className="text-sm font-bold text-amber-700 font-mono mt-0.5">
                  {inHandbookCount}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E6E0D2] text-center">
                <p className="text-[10px] text-[#737373] uppercase font-bold">{t.industry.statSkillGaps}</p>
                <p className="text-sm font-bold text-[#888888] font-mono mt-0.5">
                  {gapCount}
                </p>
              </div>
            </div>
          </div>

          {/* TAB CONTROLS */}
          <div className="flex border-b border-[#E6E0D2] overflow-x-auto gap-2">
            <button
              onClick={() => setActiveTab("skills")}
              className={`pb-2.5 px-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all shrink-0 cursor-pointer ${
                activeTab === "skills"
                  ? "border-[#121212] text-[#121212]"
                  : "border-transparent text-[#737373] hover:text-[#121212]"
              }`}
            >
              {t.industry.tabsSkills} ({skillAnalysis.length})
            </button>

            <button
              onClick={() => setActiveTab("market")}
              className={`pb-2.5 px-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all shrink-0 cursor-pointer ${
                activeTab === "market"
                  ? "border-[#121212] text-[#121212]"
                  : "border-transparent text-[#737373] hover:text-[#121212]"
              }`}
            >
              {t.industry.tabsMarket}
            </button>

            <button
              onClick={() => setActiveTab("recommendations")}
              className={`pb-2.5 px-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all shrink-0 cursor-pointer ${
                activeTab === "recommendations"
                  ? "border-[#121212] text-[#121212]"
                  : "border-transparent text-[#737373] hover:text-[#121212]"
              }`}
            >
              {t.industry.tabsRecommendations} ({inHandbookCount})
            </button>

            <button
              onClick={() => setActiveTab("cv")}
              className={`pb-2.5 px-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all shrink-0 cursor-pointer ${
                activeTab === "cv"
                  ? "border-[#121212] text-[#121212]"
                  : "border-transparent text-[#737373] hover:text-[#121212]"
              }`}
            >
              {t.industry.tabsCvPoints}
            </button>
          </div>

          {/* TAB 1: SKILL MATRIX */}
          {activeTab === "skills" && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {skillAnalysis.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2 shadow-2xs ${
                      item.status === "acquired"
                        ? "bg-white border-emerald-300"
                        : item.status === "in_handbook"
                        ? item.isFromProfile
                          ? "bg-amber-50/70 border-amber-300 ring-1 ring-amber-200"
                          : "bg-amber-50/50 border-amber-200"
                        : "bg-[#F8F6F0] border-[#E6E0D2]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="font-bold text-xs text-[#121212]">{item.skill}</p>
                          {item.isFromProfile && (
                            <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 shrink-0">
                              ★ {t.industry.specializationInSkillBadge}
                            </span>
                          )}
                        </div>
                        {item.matchedModule && (
                          <p className="text-[11px] text-[#666666] line-clamp-1 mt-0.5">
                            {t.industry.sourceModule} <span className="font-semibold">{item.matchedModule.title}</span> ({item.matchedModule.credits} ECTS)
                          </p>
                        )}
                      </div>

                      <span
                        className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                          item.status === "acquired"
                            ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                            : item.status === "in_handbook"
                            ? "bg-amber-100 text-amber-950 border border-amber-300"
                            : "bg-[#E6E0D2] text-[#555555]"
                        }`}
                      >
                        {item.status === "acquired"
                          ? t.industry.statusAcquired
                          : item.status === "in_handbook"
                          ? t.industry.statusInHandbook
                          : t.industry.statusIndustryGap}
                      </span>
                    </div>

                    {item.status === "in_handbook" && item.matchedModule && onInspectModule && (
                      <button
                        onClick={() => {
                          onInspectModule(item.matchedModule!.id);
                          onClose();
                        }}
                        className="self-end text-[10px] font-semibold text-amber-900 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
                      >
                        <span>{t.industry.addModuleToPlan}</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: MARKET & SALARY */}
          {activeTab === "market" && (
            <div className="space-y-4">
              {/* Schwerpunkt Arbeitsmarkt-Einfluss Card */}
              <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#E6E0D2] space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#121212] font-bold text-xs">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>{t.industry.specializationImpactTitle}</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                      synergyTier === "high"
                        ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                        : synergyTier === "moderate"
                        ? "bg-amber-100 text-amber-900 border-amber-300"
                        : "bg-zinc-100 text-zinc-800 border-zinc-300"
                    }`}
                  >
                    {synergyTier === "high"
                      ? t.industry.synergyHigh
                      : synergyTier === "moderate"
                      ? t.industry.synergyModerate
                      : t.industry.synergyLow}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="bg-white p-3 rounded-xl border border-[#E6E0D2]">
                    <p className="text-[10px] text-[#737373] uppercase font-bold">
                      {t.industry.specializationLabel}
                    </p>
                    <p className="text-xs font-bold text-[#121212] mt-0.5 truncate">
                      {activeProfile}
                    </p>
                    <p className="text-[11px] text-[#666666] mt-1">
                      {profileModuleIdSet.size} {t.industry.specializationModulesCount} im Modulhandbuch.
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-[#E6E0D2]">
                    <p className="text-[10px] text-[#737373] uppercase font-bold">
                      Gehaltseinfluss durch Spezialisierung
                    </p>
                    <p className="text-sm font-extrabold text-emerald-700 font-mono mt-0.5">
                      {salaryPremiumText}
                    </p>
                    <p className="text-[11px] text-[#666666] mt-1">
                      {synergyTier === "high"
                        ? "Überdurchschnittliche Einstiegschancen im DACH-Recruiting."
                        : "Spezialisierungsaufschlag gegenüber allgemeinem Abschluss."}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#555555] leading-relaxed pt-1">
                  {synergyTier === "high"
                    ? `Die Kombination aus Ihrem Schwerpunkt "${activeProfile}" und dem Berufsbild "${activeCareer?.title}" verschafft Ihnen ein erstklassiges Bewerberprofil im DACH-Raum. Unternehmen honorieren diese zielgerichtete Qualifikation mit verkürzten Einarbeitungszeiten und attraktiven Einstiegsgehältern.`
                    : synergyTier === "moderate"
                    ? `Ihr Schwerpunkt "${activeProfile}" deckt wertvolle technische Schnittstellen zum Berufsbild "${activeCareer?.title}" ab. Dies verschafft Ihnen ein gesuchtes interdisziplinäres T-Shaped-Profil.`
                    : `Ihr Schwerpunkt "${activeProfile}" bildet ein breites ingenieurwissenschaftliches Fundament. Um Ihre Marktchancen für "${activeCareer?.title}" zu maximieren, empfehlen wir gezielte Vertiefungsmodule aus dem Wahlbereich.`}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Salary Card */}
                <div className="p-4 rounded-2xl bg-white border border-[#E6E0D2] space-y-2 shadow-xs">
                  <div className="flex items-center gap-2 text-[#121212] font-bold text-xs">
                    <Building2 className="w-4 h-4 text-emerald-600" />
                    <span>{t.industry.salaryTitle}</span>
                  </div>
                  <p className="text-xl font-black text-emerald-700 font-mono">
                    {activeCareer?.salary_range_dach || "€58.000 - €74.000 / Jahr"}
                  </p>
                  <p className="text-[11px] text-[#737373] leading-relaxed">
                    Einstiegsgehalt für Absolventen (M.Sc. / B.Sc.) in Deutschland, Österreich und der Schweiz (Quelle: Branchenspiegel DACH).
                  </p>
                </div>

                {/* Market Demand */}
                <div className="p-4 rounded-2xl bg-white border border-[#E6E0D2] space-y-2 shadow-xs">
                  <div className="flex items-center gap-2 text-[#121212] font-bold text-xs">
                    <TrendingUp className="w-4 h-4 text-amber-600" />
                    <span>{t.industry.demandLevelTitle}</span>
                  </div>
                  <p className="text-base font-bold text-[#121212]">
                    {activeCareer?.market_demand_level === "Very High"
                      ? "🔥 Sehr hohe Nachfrage (Dringender Fachkräftebedarf)"
                      : "Stabile & wachsende Nachfrage"}
                  </p>
                  <p className="text-[11px] text-[#737373] leading-relaxed">
                    Überdurchschnittliche Stellenausschreibungen auf StepStone, LinkedIn und Branchenportalen für diesen Abschluss.
                  </p>
                </div>
              </div>

              {/* Hiring Locations & Certifications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-[#E6E0D2] space-y-2 shadow-xs">
                  <div className="flex items-center gap-2 text-[#121212] font-bold text-xs">
                    <MapPin className="w-4 h-4 text-[#121212]" />
                    <span>{t.industry.locationsTitle}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(activeCareer?.hiring_locations || ["München", "Stuttgart", "Berlin", "Frankfurt", "Zürich"]).map(
                      (loc, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-[#F8F6F0] border border-[#E6E0D2] text-xs font-semibold text-[#121212]"
                        >
                          {loc}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E6E0D2] space-y-2 shadow-xs">
                  <div className="flex items-center gap-2 text-[#121212] font-bold text-xs">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>{t.industry.certsTitle}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(activeCareer?.top_certifications && activeCareer.top_certifications.length > 0
                      ? activeCareer.top_certifications
                      : ["Six Sigma Green Belt", "AWS Cloud Practitioner", "Scrum Master (PSM I)"]
                    ).map((cert, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CURRICULUM RECOMMENDATIONS */}
          {activeTab === "recommendations" && (
            <div className="space-y-3">
              {inHandbookCount === 0 ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-sm text-emerald-950">Ausgezeichnet!</h4>
                  <p className="text-xs text-emerald-800">
                    Ihr aktueller Studienplan deckt bereits alle im Modulhandbuch vorhandenen Kernfächer für dieses Berufsbild ab.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-xs text-[#666666] leading-relaxed">
                    Diese im Modulhandbuch vorhandenen Wahlpflichtmodule aus Ihrem Schwerpunkt <span className="font-semibold text-[#121212]">"{activeProfile}"</span> schließen die verbleibenden Qualifikationslücken für Ihren Zielberuf:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {skillAnalysis
                      .filter(
                        (s) =>
                          s.status === "in_handbook" &&
                          s.matchedModule &&
                          isModuleEligibleForProfile(s.matchedModule, activeProfile, currentDataset)
                      )
                      .sort((a, b) => (b.isFromProfile ? 1 : 0) - (a.isFromProfile ? 1 : 0))
                      .map((item, idx) => (
                        <div
                          key={idx}
                          className={`p-4 rounded-xl bg-white border transition-colors shadow-2xs flex items-start justify-between gap-3 ${
                            item.isFromProfile
                              ? "border-amber-400 ring-1 ring-amber-200"
                              : "border-[#E6E0D2] hover:border-amber-400"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#121212] text-white">
                                {item.matchedModule!.id}
                              </span>
                              <span className="text-[10px] font-semibold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                                Schließt: {item.skill}
                              </span>
                              {item.isFromProfile && (
                                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                                  ★ {t.industry.inSpecializationBadge}
                                </span>
                              )}
                            </div>
                            <h4 className="font-bold text-xs text-[#121212]">{item.matchedModule!.title}</h4>
                            <p className="text-[11px] text-[#737373]">
                              {item.matchedModule!.credits} ECTS • {item.matchedModule!.turnus}
                            </p>
                          </div>

                          {onInspectModule && (
                            <button
                              onClick={() => {
                                onInspectModule(item.matchedModule!.id);
                                onClose();
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-[#F8F6F0] hover:bg-amber-100 text-[#121212] border border-[#E6E0D2] text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                            >
                              {t.industry.addModuleToPlan}
                            </button>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ATS CV BULLET POINTS */}
          {activeTab === "cv" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-[#121212]" />
                  <h4 className="font-bold text-xs text-[#121212]">{t.industry.cvPointsTitle}</h4>
                </div>
                <button
                  onClick={handleCopyCv}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#121212] hover:bg-[#262626] text-white text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{t.industry.copiedCvBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-white/80" />
                      <span>{t.industry.copyCvBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#E6E0D2] space-y-2.5">
                {generatedCvPoints.map((pt, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#333333] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#121212] mt-1.5 shrink-0" />
                    <p>{pt}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Bar */}
        <div className="p-4 px-6 border-t border-[#E6E0D2] bg-[#F8F6F0] flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#666666] hover:text-[#121212] hover:bg-[#F1EDE2] transition-colors cursor-pointer"
          >
            {t.premium.cancel}
          </button>

          <button
            onClick={handleExportReport}
            disabled={!isPremium}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121212] hover:bg-[#262626] disabled:opacity-50 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-white/80" />
            <span>{t.industry.downloadReportBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
