"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import rawDataset from "@/data/tu_dortmund_maschinenbau.json";
import rawCareers from "@/data/career_profiles.json";

import { CurriculumDataset, CareerTarget, Module, PlannedModule } from "@/types/curriculum";
import { Locale, translations } from "@/locales";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { AnalysisLoadingModal } from "@/components/landing/AnalysisLoadingModal";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { FounderStorySection } from "@/components/landing/FounderStorySection";
import { PricingSection } from "@/components/landing/PricingSection";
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
import { ArrowLeft, Network, Calendar, Gift, X, ShieldCheck, UploadCloud } from "lucide-react";

import { AuthProvider, useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/auth/AuthModal";
import { PremiumUpgradeModal } from "@/components/auth/PremiumUpgradeModal";
import { IndustryAnalysisModal } from "@/components/industry/IndustryAnalysisModal";
import { SavedPlansModal } from "@/components/auth/SavedPlansModal";
import { PaymentSuccessModal } from "@/components/auth/PaymentSuccessModal";
import { BillingModal } from "@/components/auth/BillingModal";
import { ReferralModal } from "@/components/referral/ReferralModal";

const dataset = rawDataset as unknown as CurriculumDataset;
const careersData = rawCareers.careers as unknown as CareerTarget[];

function MainApp() {
  const { user, updatePreferences, upgradePlan, setAuthenticatedGoogleUser, hasFeatureAccess, referredByCode } = useAuth();
  const isPremium = user?.isPremium ?? false;
  const [dismissedRefBanner, setDismissedRefBanner] = useState(false);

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

  // Auth & Premium Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);
  const [isSavedPlansModalOpen, setIsSavedPlansModalOpen] = useState(false);
  const [isPaymentSuccessOpen, setIsPaymentSuccessOpen] = useState(false);
  const [isBillingModalOpen, setIsBillingModalOpen] = useState(false);
  const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
  const [successPlanName, setSuccessPlanName] = useState("");
  const [premiumContext, setPremiumContext] = useState<"career" | "filters" | "general">("general");

  // Check for Stripe Checkout return (?upgrade=success) and Google OAuth return (?auth=google_success)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const searchParams = new URLSearchParams(window.location.search);

    // 1. Google OAuth Return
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

    // Google OAuth Error notification
    const authError = searchParams.get("auth_error");
    if (authError) {
      console.error("Google Auth Callback Error:", authError);
      alert(`Google ile oturum açılamadı: ${decodeURIComponent(authError)}`);
      const url = new URL(window.location.href);
      url.searchParams.delete("auth_error");
      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
    }

    // 2. Stripe Checkout Return
    if (searchParams.get("upgrade") === "success") {
      const sessionId = searchParams.get("session_id");

      // Cryptographically verify session with backend if sessionId is present
      if (sessionId && sessionId.startsWith("cs_")) {
        fetch(`/api/checkout/verify?session_id=${encodeURIComponent(sessionId)}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.ok && data.paid) {
              setSuccessPlanName(t.pricing.proTitle);
              upgradePlan("pro", sessionId, data.customerEmail, data.customerName);
              setIsPaymentSuccessOpen(true);
            } else {
              console.warn("Session verification unconfirmed:", data);
            }
          })
          .catch((err) => {
            console.error("Verification error:", err);
          });
      }

      // Clean URL query parameters gracefully
      const url = new URL(window.location.href);
      url.searchParams.delete("upgrade");
      url.searchParams.delete("plan");
      url.searchParams.delete("session_id");
      url.searchParams.delete("simulated");
      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
    }
  }, [t, upgradePlan, setAuthenticatedGoogleUser]);

  // Dynamic Dataset (Supports newly parsed Modulhandbuch from Gemini + LocalStorage persistence)
  const [currentDataset, setCurrentDataset] = useState<CurriculumDataset>(dataset);
  const [careers, setCareers] = useState<CareerTarget[]>(careersData);
  const [uploadedCurricula, setUploadedCurricula] = useState<Array<{ key: string; label: string; dataset: CurriculumDataset }>>([]);
  const [isIndustryModalOpen, setIsIndustryModalOpen] = useState(false);
  const [isExtractionReportOpen, setIsExtractionReportOpen] = useState(false);

  // Workspace State
  const profileNames = useMemo(() => Object.keys(currentDataset.profiles), [currentDataset]);
  const [selectedProfile, setSelectedProfile] = useState<string>("IT in Produktion und Logistik");
  const [selectedCareerId, setSelectedCareerId] = useState<string>(careersData[0]?.id || "industrial_data_scientist");
  const [startTurnus, setStartTurnus] = useState<"WiSe" | "SoSe">("WiSe");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [hoveredModuleId, setHoveredModuleId] = useState<string | null>(null);
  const [graphViewMode, setGraphViewMode] = useState<ViewMode>("plan");
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>("all");
  const [mobileWorkspaceTab, setMobileWorkspaceTab] = useState<"graph" | "plan">("graph");

  // Interactive Custom Plan & Progress Synchronization State
  const [customPlan, setCustomPlan] = useState<PlannedModule[] | null>(null);
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set());
  const [moduleGrades, setModuleGrades] = useState<Record<string, string>>({});

  const datasetStorageKey = useMemo(
    () => `${currentDataset.program.university}_${currentDataset.program.degree}`.replace(/\s+/g, "_"),
    [currentDataset.program.university, currentDataset.program.degree]
  );

  const customPlanStorageKey = useMemo(
    () => `kb_custom_plan_v1_${datasetStorageKey}_${selectedProfile}_${selectedCareerId}_${startTurnus}`,
    [datasetStorageKey, selectedProfile, selectedCareerId, startTurnus]
  );

  // Restore persisted uploaded curricula & last active curriculum on mount
  useEffect(() => {
    try {
      const rawHistory = localStorage.getItem("kb_uploaded_curricula_v1");
      if (rawHistory) {
        const parsedHistory = JSON.parse(rawHistory);
        if (Array.isArray(parsedHistory) && parsedHistory.length > 0) {
          setUploadedCurricula(parsedHistory);
        }
      }
      const rawActive = localStorage.getItem("kb_active_curriculum_v1");
      if (rawActive) {
        const parsedActive = JSON.parse(rawActive) as CurriculumDataset;
        if (parsedActive?.program && Array.isArray(parsedActive?.modules) && parsedActive.modules.length > 0) {
          setCurrentDataset(parsedActive);
          const restoredCareers =
            parsedActive.careers && parsedActive.careers.length > 0 ? parsedActive.careers : careersData;
          setCareers(restoredCareers);
          if (restoredCareers[0]?.id) setSelectedCareerId(restoredCareers[0].id);
          const restoredProfiles = Object.keys(parsedActive.profiles || {});
          if (restoredProfiles[0]) setSelectedProfile(restoredProfiles[0]);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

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
        // ignore storage quota errors
      }
    },
    [customPlanStorageKey]
  );

  const activateDataset = useCallback((ds: CurriculumDataset, saveToHistory = false) => {
    setCurrentDataset(ds);
    const nextCareers = ds.careers && ds.careers.length > 0 ? ds.careers : careersData;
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
  }, []);

  // Sync user saved preferences on login
  useEffect(() => {
    if (user?.preferences?.selectedProfile && profileNames.includes(user.preferences.selectedProfile)) {
      setSelectedProfile(user.preferences.selectedProfile);
    }
    if (user?.preferences?.selectedCareerId) {
      setSelectedCareerId(user.preferences.selectedCareerId);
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

  // Require Premium Trigger
  const handleRequirePremium = (context: "career" | "filters" | "general" = "general") => {
    setPremiumContext(context);
    setIsPremiumModalOpen(true);
  };

  // Safe career change (checks premium)
  const handleSelectCareer = (careerId: string) => {
    if (!isPremium) {
      handleRequirePremium("career");
      return;
    }
    setSelectedCareerId(careerId);
    updatePreferences({ selectedCareerId: careerId });
  };

  // Trigger real or demo analysis
  const handleStartAnalysis = async (fileOrName: File | string) => {
    setAnalysisError(null);
    setIsAnalyzing(true);

    if (typeof fileOrName === "string") {
      // Demo mode with pre-loaded dataset
      setAnalyzedFileName(fileOrName);
      setAnalysisStatusText(t.hero.loadingSample);
      setAnalysisProgress(45);
      setTimeout(() => setAnalysisProgress(85), 350);
      setTimeout(() => {
        setAnalysisProgress(100);
        activateDataset(dataset, false);
        setSelectedProfile("IT in Produktion und Logistik");
        setSelectedCareerId(careersData[0]?.id || "industrial_data_scientist");
        setIsAnalyzing(false);
        setViewMode("workspace");
      }, 750);
      return;
    }

    // Real PDF/JSON upload mode with Gemini Flash API
    const file = fileOrName;
    setAnalyzedFileName(file.name);
    setAnalysisStatusText(
      locale === "de"
        ? "Modulhandbuch wird gescannt und für KI-Analyse vorbereitet..."
        : locale === "en"
        ? "Scanning handbook and preparing for AI extraction..."
        : "Modulhandbuch taranıyor ve hızlı AI analizine hazırlanıyor..."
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
              : "Bologna & AKTS kuralları ve sınav yönetmeliği çözümleniyor..."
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

      const transitionDelay = data.cached ? 200 : 400;
      setTimeout(() => {
        activateDataset(data.dataset, true);
        setIsAnalyzing(false);
        setViewMode("workspace");
        setIsExtractionReportOpen(true);
      }, transitionDelay);
    } catch (err: any) {
      if (progressTimer) clearInterval(progressTimer);
      console.error("Gemini analysis error:", err);
      setAnalysisError(
        err.message ||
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

  // Compute AI Optimal Study Plan
  const optimalResult = useMemo(() => {
    return generateOptimalPlan(currentDataset, selectedProfile, selectedCareer, startTurnus);
  }, [currentDataset, selectedProfile, selectedCareer, startTurnus]);

  // Active Plan (either user-customized plan or AI optimal plan)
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

  // All modules map (including any custom modules in the plan)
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
        is_custom: !currentDataset.modules.some((m) => m.id === mod.id) && !currentDataset.core_mandatory.some((m) => m.id === mod.id),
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

  // Active module object & its planned semester
  const activeModule = useMemo(() => {
    return activeModuleId ? allModulesMap.get(activeModuleId) || null : null;
  }, [activeModuleId, allModulesMap]);

  const activeModulePlannedSemester = useMemo(() => {
    if (!activeModuleId) return null;
    return plan.find((p) => p.module_id === activeModuleId)?.semester || null;
  }, [activeModuleId, plan]);

  // Workspace View
  if (viewMode === "workspace") {
    return (
      <div className="flex flex-col h-screen w-full max-w-[100vw] bg-[#F8F6F0] dark:bg-[#0D0D0D] text-[#121212] dark:text-[#F5F5F5] overflow-hidden font-sans transition-colors">
        {/* Workspace Return & Curriculum Management Bar */}
        <div className="bg-[#F8F6F0] dark:bg-[#141414] border-b border-[#E6E0D2] dark:border-[#262626] px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2 text-xs transition-colors">
          <button
            onClick={() => setViewMode("landing")}
            className="flex items-center gap-1.5 text-[#444444] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white font-medium px-2 py-1 rounded-lg hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.workspace.backToHome}</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="text-[#737373] dark:text-[#A3A3A3] hidden xl:inline shrink-0">
              {t.workspace.activeProgram}:
            </span>

            {/* Curriculum Switcher if multiple uploaded curricula exist */}
            {uploadedCurricula.length > 0 ? (
              <select
                value={datasetStorageKey}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "DEFAULT_TU_DORTMUND") {
                    activateDataset(dataset, false);
                  } else {
                    const found = uploadedCurricula.find((u) => u.key === val);
                    if (found) activateDataset(found.dataset, false);
                  }
                }}
                className="font-semibold text-[#121212] dark:text-[#F5F5F5] bg-white dark:bg-[#1C1C1C] px-2.5 py-1 rounded-lg border border-[#E6E0D2] dark:border-[#333333] max-w-[180px] sm:max-w-xs md:max-w-md truncate text-[11px] sm:text-xs cursor-pointer focus:outline-none"
              >
                {uploadedCurricula.map((u) => (
                  <option key={u.key} value={u.key} className="bg-white dark:bg-[#1C1C1C]">
                    📄 {u.label} ({u.dataset.program.version})
                  </option>
                ))}
                <option value="DEFAULT_TU_DORTMUND" className="bg-white dark:bg-[#1C1C1C]">
                  🎓 {dataset.program.university} • {dataset.program.degree} (Muster)
                </option>
              </select>
            ) : (
              <span className="font-semibold text-[#121212] dark:text-[#F5F5F5] bg-white dark:bg-[#1C1C1C] px-2 sm:px-2.5 py-0.5 rounded-lg border border-[#E6E0D2] dark:border-[#333333] truncate max-w-[180px] xs:max-w-[240px] sm:max-w-md text-[11px] sm:text-xs">
                {currentDataset.program.university} • {currentDataset.program.degree} ({currentDataset.program.version})
              </span>
            )}

            {/* Extraction Report & Quality Audit Trigger */}
            <button
              onClick={() => setIsExtractionReportOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
              title="Modulhandbuch-Analyse & Erkennungsbericht öffnen"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">
                {locale === "tr" ? "Algılama Raporu" : locale === "en" ? "Audit Report" : "Modulhandbuch-Bericht"}
              </span>
              <span className="font-mono text-[10px]">
                {currentDataset.qualityReport?.confidenceScore || 96}%
              </span>
            </button>

            {/* Quick Upload New PDF/JSON directly inside Workspace */}
            <label
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#121212] dark:bg-white hover:bg-[#333333] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-[11px] font-bold transition-colors cursor-pointer shrink-0 shadow-2xs"
              title={
                locale === "tr"
                  ? "Yeni Modulhandbuch PDF veya JSON yükle"
                  : locale === "en"
                  ? "Upload new Module Handbook PDF or JSON"
                  : "Neues Modulhandbuch (PDF/JSON) scannen"
              }
            >
              <UploadCloud className="w-3.5 h-3.5 text-[#E5322D]" />
              <span className="hidden md:inline">
                {locale === "tr" ? "Yeni PDF Yükle" : locale === "en" ? "Upload PDF" : "PDF scannen"}
              </span>
              <input
                type="file"
                accept=".pdf,.json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleStartAnalysis(f);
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
          onToggleTurnus={(t) => {
            setStartTurnus(t);
            updatePreferences({ startTurnus: t });
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          currentLocale={locale}
          onLocaleChange={setLocale}
          t={t}
          isPremium={hasFeatureAccess("career")}
          onRequirePremium={handleRequirePremium}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onOpenIndustryAnalysis={() => setIsIndustryModalOpen(true)}
          onOpenSavedPlans={() => setIsSavedPlansModalOpen(true)}
          onOpenBilling={() => setIsBillingModalOpen(true)}
          onOpenReferral={() => setIsReferralModalOpen(true)}
        />

        {/* Mobile View Switcher Tab for Workspace (Graph vs Study Plan) */}
        <div className="lg:hidden flex items-center border-b border-[#E6E0D2] dark:border-[#262626] bg-white dark:bg-[#181818] p-1.5 gap-2 shrink-0">
          <button
            onClick={() => setMobileWorkspaceTab("graph")}
            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              mobileWorkspaceTab === "graph"
                ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212] shadow-xs"
                : "text-[#666666] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white"
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>{t.nav.curriculumMap}</span>
          </button>
          <button
            onClick={() => setMobileWorkspaceTab("plan")}
            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              mobileWorkspaceTab === "plan"
                ? "bg-[#121212] dark:bg-white text-white dark:text-[#121212] shadow-xs"
                : "text-[#666666] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white"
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
              isPremium={hasFeatureAccess("filters")}
              onRequirePremium={handleRequirePremium}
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
              t={t}
              locale={locale}
              storageKey={datasetStorageKey}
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

        {/* Extraction Quality & Curriculum Audit Modal */}
        <ExtractionReportModal
          isOpen={isExtractionReportOpen}
          onClose={() => setIsExtractionReportOpen(false)}
          dataset={currentDataset}
          locale={locale}
          onSelectModule={(modId) => setActiveModuleId(modId)}
          onUploadNewFile={(file) => handleStartAnalysis(file)}
        />

        {/* Duplicate Analysis Loading Modal inside Workspace for direct re-scans */}
        {isAnalyzing && (
          <AnalysisLoadingModal
            fileName={analyzedFileName}
            t={t}
            progress={analysisProgress}
            statusText={analysisStatusText}
            errorMessage={analysisError}
            onCancel={() => setIsAnalyzing(false)}
            onUseDemoFallback={() => handleStartAnalysis("Muster_Curriculum_MSc_Maschinenbau.pdf")}
          />
        )}

        {/* Industry Analysis Modal */}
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
          isPremium={hasFeatureAccess("industry")}
          onRequirePremium={handleRequirePremium}
          onInspectModule={(modId) => setActiveModuleId(modId)}
          t={t}
        />

        {/* Auth & Premium Modals in Workspace */}
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          t={t}
        />

        <PremiumUpgradeModal
          isOpen={isPremiumModalOpen}
          onClose={() => setIsPremiumModalOpen(false)}
          t={t}
          locale={locale}
          featureContext={premiumContext}
          onOpenPricing={() => {
            setViewMode("landing");
            setTimeout(() => {
              const pricingEl = document.getElementById("pricing");
              pricingEl?.scrollIntoView({ behavior: "smooth" });
            }, 100);
          }}
        />

        <SavedPlansModal
          isOpen={isSavedPlansModalOpen}
          onClose={() => setIsSavedPlansModalOpen(false)}
          currentPlanData={{
            plan,
            profileName: selectedProfile,
            career: selectedCareer,
            startTurnus,
            validation,
          }}
          onLoadPlan={(sp) => {
            if (sp.profileName && profileNames.includes(sp.profileName)) {
              setSelectedProfile(sp.profileName);
            }
            if (sp.careerId) setSelectedCareerId(sp.careerId);
            if (sp.startTurnus) setStartTurnus(sp.startTurnus);
            if (Array.isArray(sp.plan) && sp.plan.length > 0) {
              persistCustomPlan(sp.plan);
            }
            updatePreferences({
              selectedProfile: sp.profileName,
              selectedCareerId: sp.careerId,
              startTurnus: sp.startTurnus,
            });
          }}
          t={t}
        />

        <BillingModal
          isOpen={isBillingModalOpen}
          onClose={() => setIsBillingModalOpen(false)}
          t={t}
        />

        <ReferralModal
          isOpen={isReferralModalOpen}
          onClose={() => setIsReferralModalOpen(false)}
          t={t}
          locale={locale}
        />
      </div>
    );
  }

  // Landing Page View
  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#FAF9F5] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F5F4] font-sans selection:bg-[#E5322D] selection:text-white transition-colors">
      {/* Incoming Referral Welcome Banner (?ref=...) */}
      {referredByCode && !dismissedRefBanner && (
        <div className="bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 text-amber-950 px-4 py-2 text-xs font-bold flex items-center justify-between gap-3 shadow-xs">
          <div className="max-w-[1600px] mx-auto flex items-center justify-center gap-2 flex-1 text-center">
            <Gift className="w-4 h-4 shrink-0" />
            <span>
              {locale === "tr"
                ? `🎉 Bir dönem arkadaşın (${referredByCode}) seni KarriereBuch'a davet etti! Modül el kitabını yükle veya demoyu dene.`
                : locale === "en"
                ? `🎉 A classmate (${referredByCode}) invited you to KarriereBuch! Upload your module handbook or try the demo.`
                : `🎉 Du wurdest von einem Kommilitonen (${referredByCode}) eingeladen! Lade dein Modulhandbuch hoch oder starte die Demo.`}
            </span>
          </div>
          <button
            onClick={() => setDismissedRefBanner(true)}
            className="p-1 rounded-lg hover:bg-black/10 transition-colors cursor-pointer shrink-0"
            aria-label="Banner schließen"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        currentLocale={locale}
        onLocaleChange={setLocale}
        t={t}
        onOpenWorkspace={() => setViewMode("workspace")}
        onOpenLegal={setLegalModalType}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenUpgrade={() => handleRequirePremium("general")}
        onOpenSavedPlans={() => setIsSavedPlansModalOpen(true)}
        onOpenIndustryAnalysis={() => setIsIndustryModalOpen(true)}
        onOpenReferral={() => setIsReferralModalOpen(true)}
        onOpenBilling={() => setIsBillingModalOpen(true)}
      />

      {/* Hero Section with Dropzone */}
      <HeroSection
        t={t}
        onUploadFile={(file) => handleStartAnalysis(file)}
        onTryDemo={() => handleStartAnalysis("Muster_Curriculum_MSc_Maschinenbau.pdf")}
      />

      {/* How it Works */}
      <HowItWorksSection t={t} />

      {/* Features Showcase */}
      <FeaturesSection t={t} />

      {/* Founder Story & Student Mission */}
      <FounderStorySection t={t} />

      {/* Pricing Section */}
      <PricingSection
        t={t}
        onSelectPlan={async (planKey) => {
          if (planKey === "free") {
            handleStartAnalysis("Muster_Curriculum_MSc_Maschinenbau.pdf");
          } else {
            try {
              const res = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  plan: planKey,
                  email: user?.email,
                  userId: user?.id,
                  locale: locale,
                }),
              });
              const data = await res.json();
              if (data.url) {
                window.location.href = data.url;
              } else {
                alert(data.error || "Zahlungssystem konnte nicht geladen werden.");
              }
            } catch (err: any) {
              console.error("Checkout initiation error:", err);
              alert(err.message || "Fehler beim Laden des Zahlungsanbieters.");
            }
          }
        }}
      />

      {/* Frequently Asked Questions (FAQ for Google Rich Snippets & AI LLM Extraction) */}
      <FAQSection
        t={t}
        onTryDemo={() => handleStartAnalysis("Muster_Curriculum_MSc_Maschinenbau.pdf")}
      />

      {/* Footer (with Impressum & Datenschutz links) */}
      <Footer t={t} onOpenLegal={setLegalModalType} />

      {/* Analysis Loading Modal */}
      {isAnalyzing && (
        <AnalysisLoadingModal
          fileName={analyzedFileName}
          t={t}
          progress={analysisProgress}
          statusText={analysisStatusText}
          errorMessage={analysisError}
          onCancel={() => setIsAnalyzing(false)}
          onUseDemoFallback={() => handleStartAnalysis("Muster_Curriculum_MSc_Maschinenbau.pdf")}
        />
      )}

      {/* Legal Modal (Impressum / Datenschutz) */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        t={t}
      />

      {/* Auth Modal (Sign In / Register / Quick Developer Login) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        t={t}
      />

      {/* Premium Upgrade Modal */}
      <PremiumUpgradeModal
        isOpen={isPremiumModalOpen}
        onClose={() => setIsPremiumModalOpen(false)}
        t={t}
        locale={locale}
        featureContext={premiumContext}
        onOpenPricing={() => {
          const pricingEl = document.getElementById("pricing");
          pricingEl?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Industry Analysis Modal (Skill-Gap & Sektör Analizi) */}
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
        isPremium={isPremium}
        onRequirePremium={handleRequirePremium}
        onInspectModule={(modId) => {
          setViewMode("workspace");
          setActiveModuleId(modId);
        }}
        t={t}
      />

      {/* Payment Success Celebration Modal */}
      <PaymentSuccessModal
        isOpen={isPaymentSuccessOpen}
        onClose={() => setIsPaymentSuccessOpen(false)}
        planName={successPlanName}
        t={t}
      />

      {/* Subscription & Invoices Billing Modal */}
      <BillingModal
        isOpen={isBillingModalOpen}
        onClose={() => setIsBillingModalOpen(false)}
        t={t}
      />

      {/* Viral Student Referral Modal */}
      <ReferralModal
        isOpen={isReferralModalOpen}
        onClose={() => setIsReferralModalOpen(false)}
        t={t}
        locale={locale}
      />
    </div>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
