"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  VERIFIED_PROGRAMS,
  TU_DORTMUND_MB_MSC,
  getVerifiedProgramBySlug,
} from "@/data/curricula_catalog";

import { CurriculumDataset, CareerTarget, Module, PlannedModule } from "@/types/curriculum";
import { SavedStudyPlan } from "@/types/auth";
import { Locale, translations } from "@/locales";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { AnalysisLoadingModal } from "@/components/landing/AnalysisLoadingModal";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { FounderStorySection } from "@/components/landing/FounderStorySection";
import { FAQSection } from "@/components/landing/FAQSection";
import { Footer } from "@/components/landing/Footer";
import { LegalModal } from "@/components/landing/LegalModal";

import { Header } from "@/components/Header";
import { CurriculumGraph } from "@/components/CurriculumGraph";
import { StudyPlanPanel } from "@/components/StudyPlanPanel";
import { ModuleDetailModal } from "@/components/ModuleDetailModal";
import { ExtractionReportModal } from "@/components/ExtractionReportModal";
import {
  generateOptimalPlan,
  validateStudyPlan,
  getAvailableModulesForPlan,
} from "@/utils/planner";
import { computeGraphLayout, ViewMode, CatalogFilter } from "@/utils/graphLayout";
import { ArrowLeft, Network, Calendar, ShieldCheck, UploadCloud, BookOpen } from "lucide-react";

import { AuthProvider, useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/auth/AuthModal";
import { IndustryAnalysisModal } from "@/components/industry/IndustryAnalysisModal";
import { SavedPlansModal } from "@/components/auth/SavedPlansModal";

const defaultDataset = TU_DORTMUND_MB_MSC;
const defaultCareers = TU_DORTMUND_MB_MSC.careers || [];

function MainApp() {
  const { user, updatePreferences, setAuthenticatedGoogleUser, importSavedPlans } = useAuth();

  // Navigation & Localization - German as Primary Default
  const [locale, setLocale] = useState<Locale>("de");
  const t = translations[locale];
  const [viewMode, setViewMode] = useState<"landing" | "workspace">("landing");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedFileName, setAnalyzedFileName] = useState("");
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState(10);
  const [analysisStatusText, setAnalysisStatusText] = useState("");
  const [legalModalType, setLegalModalType] = useState<"impressum" | "datenschutz" | null>(null);

  // Optional Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSavedPlansModalOpen, setIsSavedPlansModalOpen] = useState(false);
  const [isIndustryModalOpen, setIsIndustryModalOpen] = useState(false);
  const [isExtractionReportOpen, setIsExtractionReportOpen] = useState(false);

  // Active Curriculum State
  const [activeProgramSlug, setActiveProgramSlug] = useState<string | null>("tu-dortmund-mb-msc");
  const [currentDataset, setCurrentDataset] = useState<CurriculumDataset>(defaultDataset);
  const [careers, setCareers] = useState<CareerTarget[]>(defaultCareers);
  const [uploadedCurricula, setUploadedCurricula] = useState<
    Array<{ key: string; label: string; dataset: CurriculumDataset }>
  >([]);

  // Workspace State
  const profileNames = useMemo(() => Object.keys(currentDataset.profiles), [currentDataset]);
  const [selectedProfile, setSelectedProfile] = useState<string>("IT in Produktion und Logistik");
  const [selectedCareerId, setSelectedCareerId] = useState<string>(
    defaultCareers[0]?.id || "industrial_data_scientist"
  );
  const [startTurnus, setStartTurnus] = useState<"WiSe" | "SoSe">("WiSe");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [hoveredModuleId, setHoveredModuleId] = useState<string | null>(null);
  const [graphViewMode, setGraphViewMode] = useState<ViewMode>("plan");
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>("all");
  const [mobileWorkspaceTab, setMobileWorkspaceTab] = useState<"graph" | "plan">("graph");

  // Interactive Custom Plan & Grade/ECTS Progress State
  const [customPlan, setCustomPlan] = useState<PlannedModule[] | null>(null);
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set());
  const [moduleGrades, setModuleGrades] = useState<Record<string, string>>({});
  const [progressSyncKey, setProgressSyncKey] = useState<number>(0);

  const currentProgramLabel = useMemo(() => {
    if (activeProgramSlug) {
      const matched = getVerifiedProgramBySlug(activeProgramSlug);
      if (matched) return matched.shortLabel;
    }
    return `${currentDataset.program.university} • ${currentDataset.program.degree}`;
  }, [activeProgramSlug, currentDataset.program.university, currentDataset.program.degree]);

  const datasetStorageKey = useMemo(
    () => `${currentDataset.program.university}_${currentDataset.program.degree}`.replace(/\s+/g, "_"),
    [currentDataset.program.university, currentDataset.program.degree]
  );

  const customPlanStorageKey = useMemo(
    () => `kb_custom_plan_v1_${datasetStorageKey}_${selectedProfile}_${selectedCareerId}_${startTurnus}`,
    [datasetStorageKey, selectedProfile, selectedCareerId, startTurnus]
  );

  const activateDataset = useCallback(
    (ds: CurriculumDataset, saveToHistory = false, verifiedSlug: string | null = null) => {
      setCurrentDataset(ds);
      setActiveProgramSlug(verifiedSlug);
      const nextCareers = ds.careers && ds.careers.length > 0 ? ds.careers : defaultCareers;
      setCareers(nextCareers);
      if (nextCareers.length > 0) {
        setSelectedCareerId(nextCareers[0].id);
      }
      const nextProfiles = Object.keys(ds.profiles || {});
      if (nextProfiles.length > 0) {
        setSelectedProfile(nextProfiles[0]);
      }

      try {
        localStorage.setItem("kb_active_curriculum_v1", JSON.stringify(ds));
        if (verifiedSlug) {
          localStorage.setItem("kb_active_program_slug_v1", verifiedSlug);
        } else {
          localStorage.removeItem("kb_active_program_slug_v1");
        }
        if (saveToHistory) {
          const key = `${ds.program.university}_${ds.program.degree}`.replace(/\s+/g, "_");
          const label = `${ds.program.university} • ${ds.program.degree}`;
          setUploadedCurricula((prev) => {
            const filtered = prev.filter((item) => item.key !== key);
            const next = [{ key, label, dataset: ds }, ...filtered].slice(0, 6);
            try {
              localStorage.setItem("kb_uploaded_curricula_v1", JSON.stringify(next));
            } catch {
              // ignore
            }
            return next;
          });
        }
      } catch {
        // ignore
      }
    },
    []
  );

  // Instant 0-second launch for any pre-verified degree program + clean URL update
  const handleSelectVerifiedProgram = useCallback(
    (slug: string) => {
      const found = getVerifiedProgramBySlug(slug) || VERIFIED_PROGRAMS[0];
      activateDataset(found.dataset, false, found.slug);
      setViewMode("workspace");
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("program", found.slug);
        window.history.replaceState({}, "", url.pathname + url.search);
      }
    },
    [activateDataset]
  );

  const handleBackToLanding = useCallback(() => {
    setViewMode("landing");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("program");
      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
    }
  }, []);

  // Restore URL deep-link (?program=..., ?lang=...), Google OAuth return, & saved custom curricula on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const rawHistory = localStorage.getItem("kb_uploaded_curricula_v1");
      if (rawHistory) {
        const parsedHistory = JSON.parse(rawHistory);
        if (Array.isArray(parsedHistory) && parsedHistory.length > 0) {
          setUploadedCurricula(parsedHistory);
        }
      }
    } catch {
      // ignore
    }

    const searchParams = new URLSearchParams(window.location.search);

    // Language param (?lang=de|tr|en)
    const langParam = searchParams.get("lang");
    if (langParam === "de" || langParam === "tr" || langParam === "en") {
      setLocale(langParam);
    }

    // Google OAuth Return
    if (searchParams.get("auth") === "google_success") {
      const userParam = searchParams.get("user");
      if (userParam) {
        try {
          const parsedUser = JSON.parse(decodeURIComponent(userParam));
          setAuthenticatedGoogleUser(parsedUser);
        } catch (e) {
          console.error("Failed to parse Google user param:", e);
        }
      }
      const url = new URL(window.location.href);
      url.searchParams.delete("auth");
      url.searchParams.delete("user");
      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
    }

    // Direct shareable link (?program=tu-dortmund-mb-msc, etc.) -> Instant Workspace Open!
    const programParam = searchParams.get("program");
    if (programParam) {
      const matched = getVerifiedProgramBySlug(programParam);
      if (matched) {
        activateDataset(matched.dataset, false, matched.slug);
        setViewMode("workspace");
        return;
      }
    }

    // Otherwise restore last active curriculum quietly in background so "Planer öffnen" resumes where left off
    try {
      const savedSlug = localStorage.getItem("kb_active_program_slug_v1");
      if (savedSlug) {
        const matched = getVerifiedProgramBySlug(savedSlug);
        if (matched) {
          activateDataset(matched.dataset, false, matched.slug);
          return;
        }
      }
      const rawActive = localStorage.getItem("kb_active_curriculum_v1");
      if (rawActive) {
        const parsedActive = JSON.parse(rawActive) as CurriculumDataset;
        if (parsedActive?.program && Array.isArray(parsedActive?.modules) && parsedActive.modules.length > 0) {
          activateDataset(parsedActive, false, null);
        }
      }
    } catch {
      // ignore
    }
  }, [activateDataset, setAuthenticatedGoogleUser]);

  // Load persisted customPlan whenever curriculum/profile/career/turnus changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(customPlanStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as PlannedModule[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCustomPlan(parsed);
          return;
        }
      }
    } catch {
      // ignore
    }
    setCustomPlan(null);
  }, [customPlanStorageKey]);

  const persistCustomPlan = useCallback(
    (nextPlan: PlannedModule[] | null) => {
      setCustomPlan(nextPlan);
      try {
        if (nextPlan && nextPlan.length > 0) {
          localStorage.setItem(customPlanStorageKey, JSON.stringify(nextPlan));
        } else {
          localStorage.removeItem(customPlanStorageKey);
        }
      } catch {
        // ignore
      }
    },
    [customPlanStorageKey]
  );

  // Sync user saved preferences on login if matching current dataset
  useEffect(() => {
    if (user?.preferences?.selectedProfile && profileNames.includes(user.preferences.selectedProfile)) {
      setSelectedProfile(user.preferences.selectedProfile);
    }
    if (user?.preferences?.startTurnus) {
      setStartTurnus(user.preferences.startTurnus);
    }
  }, [user, profileNames]);

  // Keep selectedProfile valid when dataset changes
  useEffect(() => {
    if (profileNames.length > 0 && !profileNames.includes(selectedProfile)) {
      setSelectedProfile(profileNames[0]);
    }
  }, [profileNames, selectedProfile]);

  // 100% Free Career Selection (Zero Paywall)
  const handleSelectCareer = (careerId: string) => {
    setSelectedCareerId(careerId);
    updatePreferences({ selectedCareerId: careerId });
  };

  // Restore any saved or imported study plan (including university switch + passed courses & grades)
  const handleLoadSavedPlan = useCallback(
    (sp: SavedStudyPlan) => {
      const matchedProg = sp.programSlug ? getVerifiedProgramBySlug(sp.programSlug) : null;
      const targetDs = matchedProg ? matchedProg.dataset : currentDataset;
      const targetProfiles = Object.keys(targetDs.profiles || {});
      const targetProfile =
        sp.profileName && targetProfiles.includes(sp.profileName)
          ? sp.profileName
          : targetProfiles[0] || selectedProfile;
      const targetCareers =
        targetDs.careers && targetDs.careers.length > 0 ? targetDs.careers : defaultCareers;
      const targetCareerId =
        sp.careerId && targetCareers.some((c) => c.id === sp.careerId)
          ? sp.careerId
          : targetCareers[0]?.id || selectedCareerId;
      const targetTurnus: "WiSe" | "SoSe" = sp.startTurnus === "SoSe" ? "SoSe" : "WiSe";

      const targetStorageKey = `${targetDs.program.university}_${targetDs.program.degree}`.replace(
        /\s+/g,
        "_"
      );
      const targetCustomKey = `kb_custom_plan_v1_${targetStorageKey}_${targetProfile}_${targetCareerId}_${targetTurnus}`;

      try {
        if (Array.isArray(sp.plan) && sp.plan.length > 0) {
          localStorage.setItem(targetCustomKey, JSON.stringify(sp.plan));
        }
        if (Array.isArray(sp.completedModuleIds)) {
          localStorage.setItem(
            `kb_completed_${targetStorageKey}`,
            JSON.stringify(sp.completedModuleIds)
          );
          setCompletedModules(new Set(sp.completedModuleIds));
        }
        if (sp.moduleGrades && typeof sp.moduleGrades === "object") {
          localStorage.setItem(
            `kb_grades_${targetStorageKey}`,
            JSON.stringify(sp.moduleGrades)
          );
          setModuleGrades({ ...sp.moduleGrades });
        }
      } catch {
        // ignore storage errors
      }

      if (matchedProg) {
        activateDataset(matchedProg.dataset, false, matchedProg.slug);
        if (typeof window !== "undefined") {
          const url = new URL(window.location.href);
          url.searchParams.set("program", matchedProg.slug);
          window.history.replaceState({}, "", url.pathname + url.search);
        }
      }

      setSelectedProfile(targetProfile);
      setSelectedCareerId(targetCareerId);
      setStartTurnus(targetTurnus);
      if (Array.isArray(sp.plan) && sp.plan.length > 0) {
        setCustomPlan(sp.plan);
      }
      setProgressSyncKey((prev) => prev + 1);
      updatePreferences({
        selectedProfile: targetProfile,
        selectedCareerId: targetCareerId,
        startTurnus: targetTurnus,
      });
      setViewMode("workspace");
    },
    [
      activateDataset,
      currentDataset,
      selectedCareerId,
      selectedProfile,
      updatePreferences,
    ]
  );

  // Custom PDF / JSON Upload Analysis via Gemini API (plus instant .JSON Plan Backup restore)
  const handleUploadCustomFile = async (file: File) => {
    // Instant client-side check if uploaded .json file is a Saved Study Plan / Backup
    if (file.name.toLowerCase().endsWith(".json") || file.type.includes("json")) {
      try {
        const rawText = await file.text();
        const parsed = JSON.parse(rawText);
        let planCandidates: SavedStudyPlan[] = [];

        if (Array.isArray(parsed?.savedPlans)) {
          planCandidates = parsed.savedPlans;
        } else if (parsed && Array.isArray(parsed.plan) && !Array.isArray(parsed.modules)) {
          const meta = parsed.metadata || {};
          planCandidates = [
            {
              id: parsed.id || `plan_${Date.now()}`,
              name:
                parsed.name ||
                (meta.profileName
                  ? `${meta.profileName}${meta.targetCareer ? ` • ${meta.targetCareer}` : ""}`
                  : file.name.replace(/\.json$/i, "")),
              programSlug: parsed.programSlug ?? activeProgramSlug,
              programLabel: parsed.programLabel ?? currentProgramLabel,
              storageKey: parsed.storageKey ?? datasetStorageKey,
              profileName: parsed.profileName || meta.profileName || selectedProfile,
              careerTitle: parsed.careerTitle || meta.targetCareer || undefined,
              careerId: parsed.careerId || selectedCareerId,
              startTurnus: (parsed.startTurnus || meta.startTurnus) === "SoSe" ? "SoSe" : "WiSe",
              totalCredits:
                typeof parsed.totalCredits === "number"
                  ? parsed.totalCredits
                  : typeof meta.totalCredits === "number"
                  ? meta.totalCredits
                  : parsed.plan.reduce(
                      (acc: number, m: PlannedModule) => acc + (Number(m.module?.credits) || 0),
                      0
                    ),
              isValid: parsed.isValid ?? meta.isValid ?? true,
              updatedAt: parsed.updatedAt || meta.generatedAt || new Date().toISOString(),
              plan: parsed.plan,
              completedModuleIds: parsed.completedModuleIds,
              moduleGrades: parsed.moduleGrades,
            },
          ];
        }

        if (planCandidates.length > 0) {
          importSavedPlans(planCandidates);
          handleLoadSavedPlan(planCandidates[0]);
          return;
        }
      } catch {
        // Not a plan backup JSON; proceed to standard curriculum analysis
      }
    }
    setAnalysisError(null);
    setIsAnalyzing(true);
    setAnalyzedFileName(file.name);
    setAnalysisStatusText(
      locale === "de"
        ? "Modulhandbuch wird gescannt und für KI-Analyse vorbereitet..."
        : locale === "en"
        ? "Scanning handbook and preparing for AI extraction..."
        : "Modulhandbuch taranıyor ve analize hazırlanıyor..."
    );
    setAnalysisProgress(16);

    let progressTimer: NodeJS.Timeout | null = null;

    try {
      let currentP = 16;
      progressTimer = setInterval(() => {
        currentP += Math.max(0.8, (94 - currentP) * 0.06);
        const rounded = Math.min(94, Math.round(currentP));
        setAnalysisProgress(rounded);

        if (rounded >= 20 && rounded < 45) {
          setAnalysisStatusText(
            locale === "de"
              ? "Bologna- & ECTS-Regeln und Prüfungsordnung werden analysiert..."
              : locale === "en"
              ? "Analyzing Bologna & ECTS rules and examination regulations..."
              : "Bologna & ECTS kuralları ve sınav yönetmeliği çözümleniyor..."
          );
        } else if (rounded >= 45 && rounded < 70) {
          setAnalysisStatusText(
            locale === "de"
              ? "Module, Voraussetzungsketten und Semesterverlauf werden abgebildet..."
              : locale === "en"
              ? "Mapping modules, prerequisite chains, and semester flow..."
              : "Dersler, önkoşul zincirleri ve sömestir akışı haritalanıyor..."
          );
        } else if (rounded >= 70 && rounded < 88) {
          setAnalysisStatusText(
            locale === "de"
              ? "Schwerpunktprofile und Karriereziele werden optimiert..."
              : locale === "en"
              ? "Balancing specialization profiles and career goals..."
              : "Uzmanlık profilleri ve kariyer hedefleri dengeleniyor..."
          );
        } else if (rounded >= 88) {
          setAnalysisStatusText(
            locale === "de"
              ? "Curriculum-Graph wird gerendert und Studienverlauf erstellt..."
              : locale === "en"
              ? "Generating curriculum graph and compiling graduation roadmap..."
              : "Akış şeması çiziliyor ve mezuniyet rotası derleniyor..."
          );
        }
      }, 550);

      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (progressTimer) clearInterval(progressTimer);

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(
          errData.error ||
            (locale === "de"
              ? `Serverfehler (${res.status})`
              : locale === "en"
              ? `Server error (${res.status})`
              : `Sunucu hatası (${res.status})`)
        );
      }

      const data = await res.json();
      if (!data.dataset) {
        throw new Error(
          locale === "de"
            ? "Gültige Curriculum-Daten konnten nicht extrahiert werden."
            : locale === "en"
            ? "Could not extract valid curriculum data."
            : "Geçerli bir müfredat verisi ayrıştırılamadı."
        );
      }

      setAnalysisProgress(100);
      setAnalysisStatusText(
        locale === "de"
          ? "Analyse abgeschlossen! Weiterleitung zum Workspace..."
          : locale === "en"
          ? "Analysis complete! Redirecting to workspace..."
          : "Analiz tamamlandı! Çalışma alanına aktarılıyorsunuz..."
      );

      const transitionDelay = data.cached ? 150 : 300;
      setTimeout(() => {
        activateDataset(data.dataset, true, null);
        if (typeof window !== "undefined") {
          const url = new URL(window.location.href);
          url.searchParams.delete("program");
          window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
        }
        setIsAnalyzing(false);
        setViewMode("workspace");
        setIsExtractionReportOpen(true);
      }, transitionDelay);
    } catch (err: unknown) {
      if (progressTimer) clearInterval(progressTimer);
      console.error("Gemini analysis error:", err);
      const message = err instanceof Error ? err.message : "";
      setAnalysisError(
        message ||
          (locale === "de"
            ? "Beim Analysieren der Datei ist ein Fehler aufgetreten."
            : locale === "en"
            ? "An error occurred while analyzing the file."
            : "Dosya analiz edilirken bir hata oluştu.")
      );
    }
  };

  // Current Career Target
  const selectedCareer = useMemo(() => {
    return careers.find((c) => c.id === selectedCareerId) || careers[0] || null;
  }, [careers, selectedCareerId]);

  // Compute Optimal Study Plan
  const optimalResult = useMemo(() => {
    return generateOptimalPlan(currentDataset, selectedProfile, selectedCareer, startTurnus);
  }, [currentDataset, selectedProfile, selectedCareer, startTurnus]);

  // Active Plan (either user-customized plan or optimal plan)
  const plan = useMemo<PlannedModule[]>(() => {
    return customPlan && customPlan.length > 0 ? customPlan : optimalResult.plan;
  }, [customPlan, optimalResult.plan]);

  // Live Regulation & Conflict Validation
  const validation = useMemo(() => {
    if (customPlan && customPlan.length > 0) {
      return validateStudyPlan(customPlan, currentDataset, selectedProfile, selectedCareer, startTurnus, locale);
    }
    return optimalResult.validation;
  }, [customPlan, optimalResult.validation, currentDataset, selectedProfile, selectedCareer, startTurnus, locale]);

  // Eligible Handbook Modules Not Yet in Plan
  const availableModules = useMemo(() => {
    return getAvailableModulesForPlan(currentDataset, selectedProfile, selectedCareer, plan);
  }, [currentDataset, selectedProfile, selectedCareer, plan]);

  // All modules map
  const allModulesMap = useMemo(() => {
    const map = new Map<string, Module>();
    for (const m of currentDataset.core_mandatory) map.set(m.id, m);
    for (const m of currentDataset.modules) map.set(m.id, m);
    for (const p of plan) {
      if (p.module && !map.has(p.module_id)) {
        map.set(p.module_id, p.module);
      }
    }
    return map;
  }, [currentDataset, plan]);

  // Interactive Study Plan Handlers
  const handleMoveModuleSemester = useCallback(
    (moduleId: string, newSemester: number) => {
      const next = plan
        .map((p) => (p.module_id === moduleId ? { ...p, semester: newSemester } : p))
        .sort((a, b) => a.semester - b.semester || a.module_id.localeCompare(b.module_id));
      persistCustomPlan(next);
    },
    [plan, persistCustomPlan]
  );

  const handleRemoveModuleFromPlan = useCallback(
    (moduleId: string) => {
      const next = plan.filter((p) => p.module_id !== moduleId);
      persistCustomPlan(next);
    },
    [plan, persistCustomPlan]
  );

  const handleAddModuleToPlan = useCallback(
    (mod: Module, semester: number, catalog?: string) => {
      const existing = plan.find((p) => p.module_id === mod.id);
      if (existing) {
        handleMoveModuleSemester(mod.id, semester);
        return;
      }
      const isPri = Boolean(selectedCareer?.priority_modules?.includes(mod.id));
      const newEntry: PlannedModule = {
        module_id: mod.id,
        semester,
        catalog: catalog || (isPri ? "Uzmanlık & Kariyer" : mod.verwendbarkeit?.[selectedProfile] || "Wahlmodul"),
        module: mod,
        is_priority_career: isPri,
        is_custom:
          !currentDataset.modules.some((m) => m.id === mod.id) &&
          !currentDataset.core_mandatory.some((m) => m.id === mod.id),
      };
      const next = [...plan, newEntry].sort(
        (a, b) => a.semester - b.semester || a.module_id.localeCompare(b.module_id)
      );
      persistCustomPlan(next);
    },
    [plan, selectedCareer, selectedProfile, currentDataset, handleMoveModuleSemester, persistCustomPlan]
  );

  const handleResetToOptimalPlan = useCallback(() => {
    persistCustomPlan(null);
  }, [persistCustomPlan]);

  // Compute 2D Structured Graph Layout
  const { nodes: layoutNodes, edges: layoutEdges, stats: layoutStats } = useMemo(() => {
    return computeGraphLayout({
      dataset: currentDataset,
      selectedProfile,
      selectedCareer,
      startTurnus,
      plan,
      viewMode: graphViewMode,
      catalogFilter,
      searchQuery,
      activeModuleId,
      hoveredModuleId,
      onSelectModule: (id) => setActiveModuleId(id),
      locale,
      completedModules,
      moduleGrades,
      conflicts: validation.conflicts,
    });
  }, [
    currentDataset,
    selectedProfile,
    selectedCareer,
    startTurnus,
    plan,
    graphViewMode,
    catalogFilter,
    searchQuery,
    activeModuleId,
    hoveredModuleId,
    locale,
    completedModules,
    moduleGrades,
    validation.conflicts,
  ]);

  const activeModule = useMemo(() => {
    return activeModuleId ? allModulesMap.get(activeModuleId) || null : null;
  }, [activeModuleId, allModulesMap]);

  const activeModulePlannedSemester = useMemo(() => {
    if (!activeModuleId) return null;
    return plan.find((p) => p.module_id === activeModuleId)?.semester || null;
  }, [activeModuleId, plan]);

  const currentSelectorValue = activeProgramSlug ? `verified:${activeProgramSlug}` : `custom:${datasetStorageKey}`;

  const currentShareUrl = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://karrierebuch.app";
    return activeProgramSlug ? `${origin}/?program=${activeProgramSlug}` : origin;
  }, [activeProgramSlug]);

  // Workspace View
  if (viewMode === "workspace") {
    return (
      <div className="flex flex-col h-screen w-full max-w-[100vw] bg-[#FAF9F5] dark:bg-[#121211] text-[#1C1917] dark:text-stone-100 overflow-hidden font-sans transition-colors">
        {/* Workspace Return & Instant Program Switcher Bar */}
        <div className="bg-[#FAF9F5] dark:bg-[#141312] border-b border-stone-200/80 dark:border-stone-800 px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2 text-xs transition-colors">
          <button
            onClick={handleBackToLanding}
            className="flex items-center gap-1.5 text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white font-medium px-2 py-1 rounded-lg hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.workspace.backToHome}</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="text-stone-500 dark:text-stone-400 hidden xl:inline shrink-0">
              {t.workspace.activeProgram}:
            </span>

            {/* Always-Available Program Switcher (Verified Programs + Uploaded PDFs) */}
            <select
              value={currentSelectorValue}
              onChange={(e) => {
                const val = e.target.value;
                if (val.startsWith("verified:")) {
                  const slug = val.replace("verified:", "");
                  handleSelectVerifiedProgram(slug);
                } else if (val.startsWith("custom:")) {
                  const key = val.replace("custom:", "");
                  const found = uploadedCurricula.find((u) => u.key === key);
                  if (found) {
                    activateDataset(found.dataset, false, null);
                    if (typeof window !== "undefined") {
                      const url = new URL(window.location.href);
                      url.searchParams.delete("program");
                      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
                    }
                  }
                }
              }}
              className="font-semibold text-[#1C1917] dark:text-stone-100 bg-white dark:bg-[#181816] px-2.5 py-1 rounded-lg border border-stone-200/80 dark:border-stone-800 max-w-[185px] sm:max-w-xs md:max-w-md truncate text-[11px] sm:text-xs cursor-pointer focus:outline-none focus:border-stone-400"
            >
              <optgroup
                label={
                  locale === "tr"
                    ? "💻 Bilgisayar & Yapay Zeka (Informatik & KI)"
                    : locale === "en"
                    ? "💻 Computer Science & AI"
                    : "💻 Informatik & KI (Verifiziert)"
                }
              >
                {VERIFIED_PROGRAMS.filter((vp) => vp.category === "informatik").map((vp) => (
                  <option key={vp.slug} value={`verified:${vp.slug}`} className="bg-white dark:bg-[#1C1C1C]">
                    🎓 {vp.shortLabel} ({vp.credits} ECTS)
                  </option>
                ))}
              </optgroup>
              <optgroup
                label={
                  locale === "tr"
                    ? "⚡ Elektrik & Bilgi Tek. (Elektrotechnik & IT)"
                    : locale === "en"
                    ? "⚡ Electrical Engineering & IT"
                    : "⚡ Elektrotechnik & Informationstechnik (Verifiziert)"
                }
              >
                {VERIFIED_PROGRAMS.filter((vp) => vp.category === "elektrotechnik").map((vp) => (
                  <option key={vp.slug} value={`verified:${vp.slug}`} className="bg-white dark:bg-[#1C1C1C]">
                    🎓 {vp.shortLabel} ({vp.credits} ECTS)
                  </option>
                ))}
              </optgroup>
              <optgroup
                label={
                  locale === "tr"
                    ? "⚙️ Makine & Otomotiv (Maschinenbau)"
                    : locale === "en"
                    ? "⚙️ Mechanical & Automotive Engineering"
                    : "⚙️ Maschinenbau & Fahrzeugtechnik (Verifiziert)"
                }
              >
                {VERIFIED_PROGRAMS.filter((vp) => vp.category === "maschinenbau").map((vp) => (
                  <option key={vp.slug} value={`verified:${vp.slug}`} className="bg-white dark:bg-[#1C1C1C]">
                    🎓 {vp.shortLabel} ({vp.credits} ECTS)
                  </option>
                ))}
              </optgroup>
              <optgroup
                label={
                  locale === "tr"
                    ? "📊 Endüstri Müh. & İşletme Bilişimi (Wing & WInfo)"
                    : locale === "en"
                    ? "📊 Industrial Engineering & Bus. Informatics"
                    : "📊 Wing & Wirtschaftsinformatik (Verifiziert)"
                }
              >
                {VERIFIED_PROGRAMS.filter((vp) => vp.category === "wing_winfo").map((vp) => (
                  <option key={vp.slug} value={`verified:${vp.slug}`} className="bg-white dark:bg-[#1C1C1C]">
                    🎓 {vp.shortLabel} ({vp.credits} ECTS)
                  </option>
                ))}
              </optgroup>
              <optgroup
                label={
                  locale === "tr"
                    ? "🏗️ İnşaat, Mimarlık & Çevre (Bau & Architektur)"
                    : locale === "en"
                    ? "🏗️ Civil, Architecture & Environment"
                    : "🏗️ Bau, Architektur & Umwelt (Verifiziert)"
                }
              >
                {VERIFIED_PROGRAMS.filter((vp) => vp.category === "bau_umwelt").map((vp) => (
                  <option key={vp.slug} value={`verified:${vp.slug}`} className="bg-white dark:bg-[#1C1C1C]">
                    🎓 {vp.shortLabel} ({vp.credits} ECTS)
                  </option>
                ))}
              </optgroup>
              <optgroup
                label={
                  locale === "tr"
                    ? "⚖️ Ekonomi, İşletme & Hukuk (BWL, VWL & Jura)"
                    : locale === "en"
                    ? "⚖️ Business, Economics & Law"
                    : "⚖️ Wirtschaft & Recht (Verifiziert)"
                }
              >
                {VERIFIED_PROGRAMS.filter((vp) => vp.category === "wirtschaft_recht").map((vp) => (
                  <option key={vp.slug} value={`verified:${vp.slug}`} className="bg-white dark:bg-[#1C1C1C]">
                    🎓 {vp.shortLabel} ({vp.credits} ECTS)
                  </option>
                ))}
              </optgroup>
              <optgroup
                label={
                  locale === "tr"
                    ? "🧬 Doğa Bilimleri, Tıp & Psikoloji"
                    : locale === "en"
                    ? "🧬 Sciences, Medicine & Psychology"
                    : "🧬 Naturwissenschaften & Gesundheit (Verifiziert)"
                }
              >
                {VERIFIED_PROGRAMS.filter((vp) => vp.category === "natur_gesundheit").map((vp) => (
                  <option key={vp.slug} value={`verified:${vp.slug}`} className="bg-white dark:bg-[#1C1C1C]">
                    🎓 {vp.shortLabel} ({vp.credits} ECTS)
                  </option>
                ))}
              </optgroup>
              {uploadedCurricula.length > 0 && (
                <optgroup
                  label={
                    locale === "tr"
                      ? "Kendi Yüklediğin PDF'ler"
                      : locale === "en"
                      ? "Uploaded Handbooks"
                      : "Eigene Modulhandbücher"
                  }
                >
                  {uploadedCurricula.map((u) => (
                    <option key={u.key} value={`custom:${u.key}`} className="bg-white dark:bg-[#1C1C1C]">
                      📄 {u.label} ({u.dataset.program.version})
                    </option>
                  ))}
                </optgroup>
              )}
            </select>

            {/* Extraction Report & Quality Audit Trigger */}
            <button
              onClick={() => setIsExtractionReportOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
              title="Modulhandbuch-Analyse & Erkennungsbericht öffnen"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">
                {locale === "tr" ? "Veri Özeti" : locale === "en" ? "Audit Report" : "PO-Bericht"}
              </span>
              <span className="font-mono text-[10px]">
                {currentDataset.qualityReport?.confidenceScore || 98}%
              </span>
            </button>

            {activeProgramSlug && (
              <Link
                href={`/studiengaenge/${activeProgramSlug}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#1C1C1C] hover:bg-stone-100 dark:hover:bg-[#252422] text-stone-700 dark:text-stone-200 border border-stone-200 dark:border-white/10 text-[11px] font-semibold transition-colors shrink-0"
                title={
                  locale === "tr"
                    ? "Resmi Modulhandbuch sayfasını aç"
                    : locale === "en"
                    ? "Open official Modulhandbuch page"
                    : "Offizielle Modulhandbuch-Seite öffnen"
                }
              >
                <BookOpen className="w-3.5 h-3.5 text-[#E5322D]" />
                <span className="hidden xl:inline">Modulhandbuch</span>
              </Link>
            )}

            {/* Quick Upload New PDF/JSON directly inside Workspace */}
            <label
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1C1917] dark:bg-stone-100 hover:bg-stone-800 dark:hover:bg-white text-white dark:text-[#1C1917] text-[11px] font-bold transition-colors cursor-pointer shrink-0 shadow-2xs"
              title={
                locale === "tr"
                  ? "Kendi Modulhandbuch PDF veya JSON dosyanı yükle"
                  : locale === "en"
                  ? "Upload custom Module Handbook PDF or JSON"
                  : "Eigenes Modulhandbuch (PDF/JSON) scannen"
              }
            >
              <UploadCloud className="w-3.5 h-3.5 text-[#E5322D]" />
              <span className="hidden md:inline">
                {locale === "tr" ? "Kendi PDF'ini Yükle" : locale === "en" ? "Scan PDF" : "Eigenes PDF"}
              </span>
              <input
                type="file"
                accept=".pdf,.json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUploadCustomFile(f);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
        </div>

        {/* Top Header */}
        <Header
          programSubtitle={`${currentDataset.program.university} • ${currentDataset.program.degree}`}
          programVersion={currentDataset.program.version}
          profiles={profileNames}
          selectedProfile={selectedProfile}
          onSelectProfile={(p) => {
            setSelectedProfile(p);
            updatePreferences({ selectedProfile: p });
          }}
          careers={careers}
          selectedCareerId={selectedCareerId}
          onSelectCareer={handleSelectCareer}
          startTurnus={startTurnus}
          onToggleTurnus={(turnus) => {
            setStartTurnus(turnus);
            updatePreferences({ startTurnus: turnus });
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          currentLocale={locale}
          onLocaleChange={setLocale}
          t={t}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onOpenIndustryAnalysis={() => setIsIndustryModalOpen(true)}
          onOpenSavedPlans={() => setIsSavedPlansModalOpen(true)}
          shareUrl={currentShareUrl}
        />

        {/* Mobile View Switcher Tab for Workspace (Graph vs Study Plan) */}
        <div className="lg:hidden flex items-center border-b border-stone-200/80 dark:border-stone-800 bg-white dark:bg-[#181816] p-1.5 gap-2 shrink-0">
          <button
            onClick={() => setMobileWorkspaceTab("graph")}
            className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              mobileWorkspaceTab === "graph"
                ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] shadow-2xs"
                : "text-stone-500 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>{t.nav.curriculumMap}</span>
          </button>
          <button
            onClick={() => setMobileWorkspaceTab("plan")}
            className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              mobileWorkspaceTab === "plan"
                ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] shadow-2xs"
                : "text-stone-500 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{t.studyPlan?.title || "Studienplan"}</span>
          </button>
        </div>

        {/* Main Content: Graph on left, Plan on right */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
          <div className={`flex-1 h-full relative ${mobileWorkspaceTab === "graph" ? "block" : "hidden lg:block"}`}>
            <CurriculumGraph
              nodes={layoutNodes}
              edges={layoutEdges}
              viewMode={graphViewMode}
              onViewModeChange={setGraphViewMode}
              catalogFilter={catalogFilter}
              onCatalogFilterChange={setCatalogFilter}
              onSelectModule={setActiveModuleId}
              hoveredModuleId={hoveredModuleId}
              onHoverModule={setHoveredModuleId}
              activeModuleId={activeModuleId}
              activeModule={activeModule}
              allModulesMap={allModulesMap}
              stats={layoutStats}
              t={t}
              isPremium={true}
            />
          </div>

          <div className={`w-full lg:w-[420px] h-full ${mobileWorkspaceTab === "plan" ? "block" : "hidden lg:block"}`}>
            <StudyPlanPanel
              plan={plan}
              validation={validation}
              career={selectedCareer}
              profileName={selectedProfile}
              startTurnus={startTurnus}
              onSelectModule={setActiveModuleId}
              onOpenIndustryAnalysis={() => setIsIndustryModalOpen(true)}
              onOpenSavedPlans={() => setIsSavedPlansModalOpen(true)}
              t={t}
              locale={locale}
              storageKey={datasetStorageKey}
              progressSyncKey={progressSyncKey}
              isCustomPlan={Boolean(customPlan && customPlan.length > 0)}
              availableModules={availableModules}
              onMoveModuleSemester={handleMoveModuleSemester}
              onRemoveModuleFromPlan={handleRemoveModuleFromPlan}
              onAddModuleToPlan={handleAddModuleToPlan}
              onResetToOptimalPlan={handleResetToOptimalPlan}
              onCompletedChange={(comp, grd) => {
                setCompletedModules(new Set(comp));
                setModuleGrades({ ...grd });
              }}
            />
          </div>
        </div>

        <ModuleDetailModal
          module={activeModule}
          onClose={() => setActiveModuleId(null)}
          onSelectModule={setActiveModuleId}
          allModulesMap={allModulesMap}
          t={t}
          plannedSemester={activeModulePlannedSemester}
          standardSemesters={currentDataset.program.standard_semesters || 6}
          onAddOrMoveInPlan={(mod, sem) => handleAddModuleToPlan(mod, sem)}
          onRemoveFromPlan={handleRemoveModuleFromPlan}
        />

        <ExtractionReportModal
          isOpen={isExtractionReportOpen}
          onClose={() => setIsExtractionReportOpen(false)}
          dataset={currentDataset}
          locale={locale}
          onSelectModule={(modId) => setActiveModuleId(modId)}
          onUploadNewFile={(file) => handleUploadCustomFile(file)}
        />

        {isAnalyzing && (
          <AnalysisLoadingModal
            fileName={analyzedFileName}
            t={t}
            progress={analysisProgress}
            statusText={analysisStatusText}
            errorMessage={analysisError}
            onCancel={() => setIsAnalyzing(false)}
            onUseDemoFallback={() => {
              setIsAnalyzing(false);
              handleSelectVerifiedProgram("tu-dortmund-mb-msc");
            }}
          />
        )}

        <IndustryAnalysisModal
          isOpen={isIndustryModalOpen}
          onClose={() => setIsIndustryModalOpen(false)}
          currentDataset={currentDataset}
          careers={careers}
          selectedCareerId={selectedCareerId}
          onSelectCareer={handleSelectCareer}
          selectedProfile={selectedProfile}
          onSelectProfile={(p) => {
            setSelectedProfile(p);
            updatePreferences({ selectedProfile: p });
          }}
          plan={plan}
          isPremium={true}
          onRequirePremium={() => {}}
          onInspectModule={(modId) => setActiveModuleId(modId)}
          t={t}
        />

        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onOpenSavedPlans={() => setIsSavedPlansModalOpen(true)}
          t={t}
        />

        <SavedPlansModal
          isOpen={isSavedPlansModalOpen}
          onClose={() => setIsSavedPlansModalOpen(false)}
          currentPlanData={{
            programSlug: activeProgramSlug,
            programLabel: currentProgramLabel,
            storageKey: datasetStorageKey,
            plan,
            profileName: selectedProfile,
            career: selectedCareer,
            startTurnus,
            validation,
            completedModuleIds: Array.from(completedModules),
            moduleGrades,
          }}
          onLoadPlan={handleLoadSavedPlan}
          t={t}
        />
      </div>
    );
  }

  // Landing Page View
  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#FAF9F5] dark:bg-[#121211] text-[#1C1917] dark:text-[#F5F5F4] font-sans selection:bg-[#E5322D] selection:text-white transition-colors">
      {/* Clean Student Navbar */}
      <Navbar
        currentLocale={locale}
        onLocaleChange={setLocale}
        t={t}
        onOpenWorkspace={() => setViewMode("workspace")}
        onOpenLegal={setLegalModalType}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenSavedPlans={() => setIsSavedPlansModalOpen(true)}
      />

      {/* Hero Section: Instant Pre-Verified Programs + Custom PDF Import */}
      <HeroSection
        t={t}
        locale={locale}
        verifiedPrograms={VERIFIED_PROGRAMS}
        onSelectVerifiedProgram={handleSelectVerifiedProgram}
        onUploadFile={(file) => handleUploadCustomFile(file)}
      />

      {/* How it Works */}
      <HowItWorksSection t={t} />

      {/* Features Showcase */}
      <FeaturesSection t={t} />

      {/* Founder Story & Authentic Student Mission */}
      <FounderStorySection t={t} />

      {/* FAQ & Free Student Calculators (Zero Fake Forum, Zero Pricing) */}
      <FAQSection
        t={t}
        onTryDemo={() => handleSelectVerifiedProgram("tu-dortmund-mb-msc")}
      />

      {/* Footer */}
      <Footer t={t} onOpenLegal={setLegalModalType} />

      {/* Analysis Loading Modal (only when scanning custom PDF/JSON) */}
      {isAnalyzing && (
        <AnalysisLoadingModal
          fileName={analyzedFileName}
          t={t}
          progress={analysisProgress}
          statusText={analysisStatusText}
          errorMessage={analysisError}
          onCancel={() => setIsAnalyzing(false)}
          onUseDemoFallback={() => {
            setIsAnalyzing(false);
            handleSelectVerifiedProgram("tu-dortmund-mb-msc");
          }}
        />
      )}

      {/* Legal Modal (Impressum / Datenschutz) */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        t={t}
      />

      {/* Optional Auth & Saved Plans Modals */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onOpenSavedPlans={() => setIsSavedPlansModalOpen(true)}
        t={t}
      />

      <SavedPlansModal
        isOpen={isSavedPlansModalOpen}
        onClose={() => setIsSavedPlansModalOpen(false)}
        currentPlanData={{
          programSlug: activeProgramSlug,
          programLabel: currentProgramLabel,
          storageKey: datasetStorageKey,
          plan,
          profileName: selectedProfile,
          career: selectedCareer,
          startTurnus,
          validation,
          completedModuleIds: Array.from(completedModules),
          moduleGrades,
        }}
        onLoadPlan={handleLoadSavedPlan}
        t={t}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
