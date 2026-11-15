"use client";

import React, { useEffect, useMemo, useState } from "react";
import { PlannedModule, ValidationStatus, CareerTarget, Module } from "@/types/curriculum";
import {
  CheckCircle2,
  AlertTriangle,
  Calendar,
  Sparkles,
  Download,
  BarChart3,
  Check,
  RotateCcw,
  Trophy,
  Plus,
  X,
  Wand2,
  Search,
  Bookmark,
} from "lucide-react";
import { Translations } from "@/locales";
import { ExportPlanModal } from "@/components/export/ExportPlanModal";

interface AvailableCandidate {
  module: Module;
  catalog: string;
  isCareerPriority: boolean;
  score: number;
}

interface StudyPlanPanelProps {
  plan: PlannedModule[];
  validation: ValidationStatus;
  career: CareerTarget | null;
  profileName: string;
  startTurnus: "WiSe" | "SoSe";
  onSelectModule: (id: string) => void;
  onOpenIndustryAnalysis?: () => void;
  onOpenSavedPlans?: () => void;
  t?: Translations;
  locale?: string;
  /** Unique key per curriculum so progress is stored separately per program */
  storageKey?: string;
  progressSyncKey?: number;
  /** Interactive Plan Editing Callbacks */
  isCustomPlan?: boolean;
  availableModules?: AvailableCandidate[];
  onMoveModuleSemester?: (moduleId: string, newSemester: number) => void;
  onRemoveModuleFromPlan?: (moduleId: string) => void;
  onAddModuleToPlan?: (module: Module, semester: number, catalog?: string) => void;
  onResetToOptimalPlan?: () => void;
  onCompletedChange?: (completed: Set<string>, grades: Record<string, string>) => void;
}

const GERMAN_GRADES = ["1.0", "1.3", "1.7", "2.0", "2.3", "2.7", "3.0", "3.3", "3.7", "4.0"];

const progressLabels: Record<string, Record<string, string>> = {
  de: {
    progress: "Studienfortschritt",
    passed: "bestanden",
    current: "Aktuell",
    done: "Abgeschlossen",
    reset: "Zurücksetzen",
    resetConfirm: "Fortschritt und Noten für diesen Studiengang wirklich zurücksetzen?",
    markPassed: "Als bestanden markieren",
    markOpen: "Als offen markieren",
    hint: "Tipp: Module abhaken, Noten eintragen oder Semester flexibel wechseln.",
    graduated: "Alle Module bestanden – herzlichen Glückwunsch!",
    avgGrade: "Ø Note",
    gradePlaceholder: "Note",
    addModuleBtn: "+ Modul",
    addModuleTitle: "Modul zum Semester hinzufügen",
    customModuleTab: "Eigenes Modul",
    handbookTab: "Aus Modulhandbuch",
    searchAvailablePlaceholder: "Wahlmodul suchen...",
    noAvailableModules: "Alle verfügbaren Module sind bereits eingeplant.",
    customTitlePlaceholder: "z.B. Industriepraktikum / Sprachkurs",
    customCodePlaceholder: "Code (z.B. PRAK-1)",
    createAddBtn: "Hinzufügen",
    removeModuleTitle: "Aus Studienplan entfernen",
    moveSemesterTitle: "Semester wechseln",
    customPlanBadge: "Angepasst",
    resetOptimalBtn: "Optimal",
    resetOptimalTitle: "Manuelle Änderungen verwerfen und KI-Optimalplan wiederherstellen",
    jobMatchCta: "Job-Match →",
  },
  tr: {
    progress: "Öğrenim İlerlemesi",
    passed: "tamamlandı",
    current: "Şu an",
    done: "Tamamlandı",
    reset: "Sıfırla",
    resetConfirm: "Bu bölüm için ilerlemeyi ve notları sıfırlamak istediğine emin misin?",
    markPassed: "Geçildi olarak işaretle",
    markOpen: "Açık olarak işaretle",
    hint: "İpucu: Geçtiğin dersleri işaretle, notunu gir veya dönemini değiştir.",
    graduated: "Tüm dersler tamamlandı – tebrikler!",
    avgGrade: "Ø Not",
    gradePlaceholder: "Not",
    addModuleBtn: "+ Ders",
    addModuleTitle: "Döneme Ders Ekle",
    customModuleTab: "Özel Ders Oluştur",
    handbookTab: "Modulhandbuch Havuzu",
    searchAvailablePlaceholder: "Seçmeli ders ara...",
    noAvailableModules: "Müfredattaki tüm uygun dersler zaten planda yer alıyor.",
    customTitlePlaceholder: "Örn: Staj / Dil Kursu / Proje",
    customCodePlaceholder: "Kod (Örn: STAJ-1)",
    createAddBtn: "Plana Ekle",
    removeModuleTitle: "Plandan çıkar",
    moveSemesterTitle: "Dönemi değiştir",
    customPlanBadge: "Özel",
    resetOptimalBtn: "Optimal",
    resetOptimalTitle: "Manuel değişiklikleri sıfırla ve AI optimal planına dön",
    jobMatchCta: "Sektör Analizi →",
  },
  en: {
    progress: "Degree Progress",
    passed: "passed",
    current: "Current",
    done: "Completed",
    reset: "Reset",
    resetConfirm: "Really reset progress and grades for this program?",
    markPassed: "Mark as passed",
    markOpen: "Mark as open",
    hint: "Tip: Tick passed modules, enter grades, or adjust semesters.",
    graduated: "All modules passed – congratulations!",
    avgGrade: "Ø Grade",
    gradePlaceholder: "Grade",
    addModuleBtn: "+ Module",
    addModuleTitle: "Add Module to Semester",
    customModuleTab: "Custom Module",
    handbookTab: "From Handbook",
    searchAvailablePlaceholder: "Search elective modules...",
    noAvailableModules: "All eligible modules are already in your plan.",
    customTitlePlaceholder: "e.g. Internship / Language Course",
    customCodePlaceholder: "Code (e.g. INT-1)",
    createAddBtn: "Add to Plan",
    removeModuleTitle: "Remove from plan",
    moveSemesterTitle: "Change semester",
    customPlanBadge: "Custom",
    resetOptimalBtn: "Optimal",
    resetOptimalTitle: "Discard manual changes and restore AI optimal plan",
    jobMatchCta: "Job-Match →",
  },
};

export function StudyPlanPanel({
  plan,
  validation,
  career,
  profileName,
  startTurnus,
  onSelectModule,
  onOpenIndustryAnalysis,
  onOpenSavedPlans,
  t,
  locale = "de",
  storageKey = "default",
  progressSyncKey = 0,
  isCustomPlan = false,
  availableModules = [],
  onMoveModuleSemester,
  onRemoveModuleFromPlan,
  onAddModuleToPlan,
  onResetToOptimalPlan,
  onCompletedChange,
}: StudyPlanPanelProps) {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [grades, setGrades] = useState<Record<string, string>>({});
  const [addingToSemester, setAddingToSemester] = useState<number | null>(null);
  const [addMode, setAddMode] = useState<"handbook" | "custom">("handbook");
  const [pickerSearch, setPickerSearch] = useState("");
  const [customTitle, setCustomTitle] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [customCredits, setCustomCredits] = useState("5");

  const L = progressLabels[locale] || progressLabels.de;
  const lsKey = `kb_completed_${storageKey}`;
  const lsGradesKey = `kb_grades_${storageKey}`;

  // Load persisted progress & grades per curriculum
  useEffect(() => {
    let nextCompleted = new Set<string>();
    let nextGrades: Record<string, string> = {};
    try {
      const raw = localStorage.getItem(lsKey);
      nextCompleted = new Set(raw ? (JSON.parse(raw) as string[]) : []);
      setCompleted(nextCompleted);
    } catch {
      setCompleted(new Set());
    }
    try {
      const rawGrades = localStorage.getItem(lsGradesKey);
      nextGrades = rawGrades ? (JSON.parse(rawGrades) as Record<string, string>) : {};
      setGrades(nextGrades);
    } catch {
      setGrades({});
    }
    onCompletedChange?.(nextCompleted, nextGrades);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lsKey, lsGradesKey, progressSyncKey]);

  const persist = (next: Set<string>) => {
    setCompleted(next);
    onCompletedChange?.(next, grades);
    try {
      localStorage.setItem(lsKey, JSON.stringify(Array.from(next)));
    } catch {
      /* storage unavailable */
    }
  };

  const persistGrades = (next: Record<string, string>) => {
    setGrades(next);
    onCompletedChange?.(completed, next);
    try {
      localStorage.setItem(lsGradesKey, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  };

  const toggleCompleted = (id: string) => {
    const next = new Set(completed);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    persist(next);
  };

  const handleSetGrade = (id: string, grade: string) => {
    const next = { ...grades };
    if (!grade) {
      delete next[id];
    } else {
      next[id] = grade;
    }
    persistGrades(next);
  };

  const handleReset = () => {
    if (window.confirm(L.resetConfirm)) {
      const emptySet = new Set<string>();
      const emptyGrades: Record<string, string> = {};
      setCompleted(emptySet);
      setGrades(emptyGrades);
      onCompletedChange?.(emptySet, emptyGrades);
      try {
        localStorage.removeItem(lsKey);
        localStorage.removeItem(lsGradesKey);
      } catch {
        // ignore
      }
    }
  };

  const getSemModules = (sem: number) => plan.filter((p) => p.semester === sem);

  const { totalCredits, doneCredits, weightedAvg } = useMemo(() => {
    let total = 0;
    let done = 0;
    let gradePointsSum = 0;
    let gradedCreditsSum = 0;

    for (const p of plan) {
      const c = Number(p.module.credits) || 0;
      total += c;
      if (completed.has(p.module_id)) {
        done += c;
        const g = parseFloat(grades[p.module_id]);
        if (!isNaN(g) && g >= 1.0 && g <= 4.0 && c > 0) {
          gradePointsSum += g * c;
          gradedCreditsSum += c;
        }
      }
    }
    const avg = gradedCreditsSum > 0 ? (gradePointsSum / gradedCreditsSum).toFixed(2) : null;
    return { totalCredits: total, doneCredits: done, weightedAvg: avg };
  }, [plan, completed, grades]);

  const percent = totalCredits > 0 ? Math.round((doneCredits / totalCredits) * 100) : 0;

  const semList = useMemo(() => {
    const semKeys = Object.keys(validation.creditsBySemester || {})
      .map(Number)
      .filter((n) => !isNaN(n));
    const maxSem = Math.max(3, ...semKeys, ...plan.map((p) => p.semester));
    return Array.from({ length: maxSem }, (_, i) => i + 1);
  }, [validation.creditsBySemester, plan]);

  const conflictMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of validation.conflicts || []) {
      if (c.moduleId && !map.has(c.moduleId)) {
        map.set(c.moduleId, c.message);
      }
    }
    return map;
  }, [validation.conflicts]);

  const currentSem = useMemo(() => {
    if (completed.size === 0) return null;
    for (const sem of semList) {
      const mods = getSemModules(sem);
      if (mods.length > 0 && mods.some((m) => !completed.has(m.module_id))) return sem;
    }
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [semList, plan, completed]);

  const filteredCandidates = useMemo(() => {
    const q = pickerSearch.toLowerCase().trim();
    if (!q) return availableModules.slice(0, 15);
    return availableModules
      .filter(
        (c) =>
          c.module.id.toLowerCase().includes(q) ||
          c.module.title.toLowerCase().includes(q) ||
          c.module.career_tags?.some((tag) => tag.toLowerCase().includes(q))
      )
      .slice(0, 15);
  }, [availableModules, pickerSearch]);

  const handleCreateCustomModule = (e: React.FormEvent, targetSem: number) => {
    e.preventDefault();
    if (!customTitle.trim() || !onAddModuleToPlan) return;
    const creditsNum = Math.max(1, Math.min(30, Number(customCredits) || 5));
    const id = customCode.trim().toUpperCase() || `CUSTOM-${Date.now().toString().slice(-3)}`;

    const newMod: Module = {
      id,
      title: customTitle.trim(),
      credits: creditsNum,
      turnus: "WiSe+SoSe",
      language: "Deutsch/Englisch",
      responsible: "Studienleistung",
      faculty: "Wahlbereich",
      teaching_format: "Seminar / Projekt / Praktikum",
      sws: 2,
      semester_recommended: targetSem,
      workload_hours: {
        total: creditsNum * 30,
        presence: creditsNum * 10,
        self_study: creditsNum * 20,
      },
      exam: { type: "Studienleistung", details: "Individuelles Zusatz- oder Wahlmodul" },
      prerequisites: { hard: [], recommended: [], raw: "Keine" },
      verwendbarkeit: { [profileName]: "Wahlkatalog B" },
      content: `${customTitle.trim()} – Individuell eingeplantes Modul im Studienverlaufsplan.`,
      competencies: "Erweiterung der fachlichen und überfachlichen Qualifikationen.",
      career_tags: ["Wahlmodul", "Praxis"],
    };

    onAddModuleToPlan(newMod, targetSem, "Wahlkatalog B (Özel)");
    setCustomTitle("");
    setCustomCode("");
    setAddingToSemester(null);
  };

  const isCompliant = validation.isValid && (!validation.conflicts || validation.conflicts.length === 0);
  const issueCount = (validation.conflicts?.length || 0) + (validation.errors?.length || 0) + (validation.warnings?.length || 0);

  return (
    <div className="w-full lg:w-[420px] bg-white dark:bg-[#141312] border-l border-stone-200/80 dark:border-stone-800 flex flex-col h-full overflow-hidden text-[#1C1917] dark:text-stone-100 font-sans transition-colors">
      {/* Consolidated Studio Panel Header */}
      <div className="p-3.5 border-b border-stone-200/80 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] space-y-2.5 transition-colors">
        {/* Row 1: Title + Inline PO Pill + Action Buttons */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Calendar className="w-4 h-4 text-[#1C1917] dark:text-stone-100 shrink-0" />
            <h3 className="font-bold text-sm text-[#1C1917] dark:text-stone-100 truncate">
              {t?.studyPlan?.title || "Studienplan"}
            </h3>

            {/* Inline PO Validation Pill */}
            <span
              title={
                isCompliant
                  ? t?.studyPlan?.compliantPill || "%100 Prüfungsordnung Uyumlu"
                  : validation.errors[0] || validation.warnings[0] || "Prüfungsordnungs-Hinweis"
              }
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border shrink-0 ${
                isCompliant
                  ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/70"
                  : "bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/70"
              }`}
            >
              {isCompliant ? (
                <>
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                  <span>{validation.totalCredits} LP</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3 h-3 shrink-0" />
                  <span>{issueCount} · {validation.totalCredits} LP</span>
                </>
              )}
            </span>

            {isCustomPlan && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 shrink-0">
                {L.customPlanBadge}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {isCustomPlan && onResetToOptimalPlan && (
              <button
                onClick={onResetToOptimalPlan}
                className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-lg bg-white dark:bg-[#181816] hover:bg-stone-100 dark:hover:bg-[#22201E] text-amber-700 dark:text-amber-300 border border-stone-200/80 dark:border-stone-800 transition-colors font-semibold cursor-pointer"
                title={L.resetOptimalTitle}
              >
                <Wand2 className="w-3 h-3" />
                <span>{L.resetOptimalBtn}</span>
              </button>
            )}

            {onOpenSavedPlans && (
              <button
                onClick={onOpenSavedPlans}
                className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg bg-white dark:bg-[#181816] hover:bg-stone-100 dark:hover:bg-[#22201E] text-[#1C1917] dark:text-stone-200 border border-stone-200/80 dark:border-stone-800 transition-colors font-semibold cursor-pointer"
                title={
                  locale === "tr"
                    ? "Planı Kaydet / .JSON Yedekle"
                    : locale === "en"
                    ? "Save Plan / .JSON Backup"
                    : "Plan speichern / .JSON-Backup"
                }
              >
                <Bookmark className="w-3 h-3 text-[#E5322D]" />
                <span>{locale === "tr" ? "Kaydet" : locale === "en" ? "Save" : "Speichern"}</span>
              </button>
            )}

            <button
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg bg-white dark:bg-[#181816] hover:bg-stone-100 dark:hover:bg-[#22201E] text-[#1C1917] dark:text-stone-200 border border-stone-200/80 dark:border-stone-800 transition-colors font-semibold cursor-pointer"
              title={t?.studyPlan?.exportTitle || "Planı PDF, iCal veya Excel Olarak Dışa Aktar"}
            >
              <Download className="w-3 h-3" />
              <span>{t?.studyPlan?.exportBtn || "Export"}</span>
            </button>
          </div>
        </div>

        {/* Row 2: Combined Progress & Career Strip */}
        <div className="p-2.5 rounded-xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 space-y-2">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold flex items-center gap-1.5 text-stone-700 dark:text-stone-200">
                <Trophy className={`w-3.5 h-3.5 ${percent === 100 ? "text-amber-500" : "text-[#E5322D]"}`} />
                {L.progress}
              </span>
              <div className="flex items-center gap-1.5">
                {weightedAvg && (
                  <span className="font-mono font-bold text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800">
                    {L.avgGrade}: {weightedAvg}
                  </span>
                )}
                <span className="font-mono font-semibold text-[11px] text-stone-600 dark:text-stone-400">
                  {doneCredits.toFixed(0)}/{totalCredits.toFixed(0)} LP · {percent}%
                </span>
                {completed.size > 0 && (
                  <button
                    onClick={handleReset}
                    title={L.reset}
                    aria-label={L.reset}
                    className="p-0.5 rounded text-stone-400 hover:text-[#E5322D] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
            <div
              className="w-full h-1.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${percent === 100 ? "bg-amber-500" : "bg-emerald-500"}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {career && (
            <div className="pt-1.5 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5 min-w-0 text-stone-700 dark:text-stone-300 font-medium">
                <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                <span className="truncate">{career.title}</span>
              </div>

              {onOpenIndustryAnalysis && (
                <button
                  onClick={onOpenIndustryAnalysis}
                  className="inline-flex items-center gap-1 font-bold text-[#E5322D] hover:underline cursor-pointer shrink-0"
                  title={t?.industry?.openFromStudyPlan || "Sektör Analizini İncele"}
                >
                  <BarChart3 className="w-3 h-3" />
                  <span>{L.jobMatchCta}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Live Conflict / Turnus Advisories Box */}
        {validation.conflicts && validation.conflicts.length > 0 && (
          <div className="p-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/70 space-y-1 max-h-20 overflow-y-auto">
            {validation.conflicts.slice(0, 3).map((conf, idx) => (
              <p key={idx} className="text-[10px] text-rose-900 dark:text-rose-200 flex items-start gap-1.5 leading-snug">
                <AlertTriangle className="w-3 h-3 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{conf.message}</span>
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Semester Modules List */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 bg-white dark:bg-[#141312] transition-colors">
        {semList.map((sem) => {
          const semModules = getSemModules(sem);
          const semTurnus =
            startTurnus === "WiSe"
              ? sem % 2 === 1
                ? "WiSe"
                : "SoSe"
              : sem % 2 === 1
              ? "SoSe"
              : "WiSe";
          const semLp = validation.creditsBySemester[sem] || 0;
          const semDone = semModules.length > 0 && semModules.every((m) => completed.has(m.module_id));
          const isCurrent = currentSem === sem;
          const isAddingHere = addingToSemester === sem;

          return (
            <div
              key={sem}
              className={`rounded-xl bg-[#FAF9F5] dark:bg-[#181816] border overflow-hidden transition-colors ${
                isCurrent
                  ? "border-[#E5322D] ring-1 ring-[#E5322D]/20"
                  : semDone
                  ? "border-emerald-300/80 dark:border-emerald-800"
                  : "border-stone-200/80 dark:border-stone-800"
              }`}
            >
              <div className="px-3 py-2 bg-white dark:bg-[#1C1B19] border-b border-stone-200/80 dark:border-stone-800 flex items-center justify-between text-xs transition-colors">
                <span className="font-bold text-[#1C1917] dark:text-white flex items-center gap-1.5">
                  {semDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                  {sem}. {t?.studyPlan?.semester || "Semester"} ({semTurnus})
                  {isCurrent && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#E5322D] text-white font-bold uppercase tracking-wide">
                      {L.current}
                    </span>
                  )}
                  {semDone && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold">
                      {L.done}
                    </span>
                  )}
                </span>

                <div className="flex items-center gap-1.5">
                  {onAddModuleToPlan && (
                    <button
                      type="button"
                      onClick={() => {
                        setAddingToSemester(isAddingHere ? null : sem);
                        setPickerSearch("");
                      }}
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-md transition-colors cursor-pointer flex items-center gap-0.5 border ${
                        isAddingHere
                          ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] border-[#1C1917] dark:border-stone-100"
                          : "bg-[#FAF9F5] dark:bg-stone-800 hover:bg-stone-200/70 dark:hover:bg-stone-700 text-[#1C1917] dark:text-stone-200 border-stone-200/80 dark:border-stone-700"
                      }`}
                    >
                      {isAddingHere ? <X className="w-2.5 h-2.5" /> : null}
                      <span>{L.addModuleBtn}</span>
                    </button>
                  )}

                  <span
                    className={`font-mono font-semibold px-2 py-0.5 rounded-md text-[11px] border ${
                      semLp > 36
                        ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-800"
                        : semLp >= 25
                        ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800"
                        : "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200/80 dark:border-stone-700"
                    }`}
                  >
                    {semLp.toFixed(0)} LP
                  </span>
                </div>
              </div>
              <div className="h-0.5 w-full bg-stone-200/70 dark:bg-stone-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    semLp > 36
                      ? "bg-rose-500"
                      : semLp > 32
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  }`}
                  style={{ width: `${Math.min(100, Math.round((semLp / 30) * 100))}%` }}
                />
              </div>

              {/* Inline Add Module Drawer for this Semester */}
              {isAddingHere && onAddModuleToPlan && (
                <div className="p-3 bg-white dark:bg-[#141312] border-b border-stone-200/80 dark:border-stone-800 space-y-2.5 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1 p-0.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1C1B19] border border-stone-200/80 dark:border-stone-800">
                      <button
                        type="button"
                        onClick={() => setAddMode("handbook")}
                        className={`text-[10px] font-bold px-2 py-1 rounded-md cursor-pointer transition-colors ${
                          addMode === "handbook"
                            ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]"
                            : "text-stone-500 dark:text-stone-400"
                        }`}
                      >
                        {L.handbookTab} ({availableModules.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddMode("custom")}
                        className={`text-[10px] font-bold px-2 py-1 rounded-md cursor-pointer transition-colors ${
                          addMode === "custom"
                            ? "bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917]"
                            : "text-stone-500 dark:text-stone-400"
                        }`}
                      >
                        {L.customModuleTab}
                      </button>
                    </div>
                  </div>

                  {addMode === "handbook" ? (
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={pickerSearch}
                          onChange={(e) => setPickerSearch(e.target.value)}
                          placeholder={L.searchAvailablePlaceholder}
                          className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1C1B19] border border-stone-200/80 dark:border-stone-800 text-xs text-[#1C1917] dark:text-white focus:outline-none"
                        />
                      </div>

                      {filteredCandidates.length === 0 ? (
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 py-2 text-center">
                          {L.noAvailableModules}
                        </p>
                      ) : (
                        <div className="max-h-40 overflow-y-auto space-y-1 pr-0.5">
                          {filteredCandidates.map((cand) => (
                            <div
                              key={cand.module.id}
                              onClick={() => {
                                onAddModuleToPlan(cand.module, sem, cand.catalog);
                                setAddingToSemester(null);
                              }}
                              className="p-2 rounded-lg bg-[#FAF9F5] dark:bg-[#1C1B19] hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200/80 dark:border-stone-800 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-mono font-bold text-[10px] text-[#1C1917] dark:text-white">
                                    {cand.module.id}
                                  </span>
                                  {cand.isCareerPriority && (
                                    <span className="text-[9px] font-bold text-amber-500">★</span>
                                  )}
                                  <span className="text-[9px] text-stone-500 dark:text-stone-400">
                                    {cand.module.turnus}
                                  </span>
                                </div>
                                <p className="text-[11px] font-medium text-[#1C1917] dark:text-stone-200 truncate">
                                  {cand.module.title}
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="font-mono font-semibold text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#141312] border border-stone-200/80 dark:border-stone-800">
                                  {cand.module.credits} LP
                                </span>
                                <Plus className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={(e) => handleCreateCustomModule(e, sem)} className="space-y-2">
                      <input
                        type="text"
                        required
                        value={customTitle}
                        onChange={(e) => setCustomTitle(e.target.value)}
                        placeholder={L.customTitlePlaceholder}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1C1B19] border border-stone-200/80 dark:border-stone-800 text-xs text-[#1C1917] dark:text-white focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={customCode}
                          onChange={(e) => setCustomCode(e.target.value)}
                          placeholder={L.customCodePlaceholder}
                          className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1C1B19] border border-stone-200/80 dark:border-stone-800 text-xs text-[#1C1917] dark:text-white focus:outline-none"
                        />
                        <input
                          type="number"
                          min={1}
                          max={30}
                          value={customCredits}
                          onChange={(e) => setCustomCredits(e.target.value)}
                          className="w-16 px-2 py-1.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1C1B19] border border-stone-200/80 dark:border-stone-800 text-xs font-mono text-[#1C1917] dark:text-white focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-[#1C1917] dark:bg-stone-100 text-white dark:text-[#1C1917] text-xs font-bold cursor-pointer shrink-0"
                        >
                          {L.createAddBtn}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              <div className="p-2 space-y-1.5">
                {semModules.map((pmod) => {
                  const isPri = pmod.is_priority_career;
                  const isMandatory = pmod.catalog.toLowerCase().includes("pflicht");
                  const isDone = completed.has(pmod.module_id);
                  const conflictMsg = conflictMap.get(pmod.module_id);
                  const isThesis =
                    pmod.module_id.toLowerCase().includes("thesis") ||
                    pmod.module.title.toLowerCase().includes("bachelorarbeit") ||
                    pmod.module.title.toLowerCase().includes("masterarbeit") ||
                    pmod.module.title.toLowerCase().includes("thesis");

                  return (
                    <div
                      key={pmod.module_id}
                      onClick={() => onSelectModule(pmod.module_id)}
                      className={`p-2 rounded-lg transition-all cursor-pointer flex items-center justify-between gap-2 text-xs border group ${
                        conflictMsg
                          ? "bg-rose-50/70 dark:bg-rose-950/25 border-rose-300 dark:border-rose-700 text-[#1C1917] dark:text-white"
                          : isDone
                          ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-900 text-[#1C1917] dark:text-white"
                          : "bg-white dark:bg-[#1C1B19] border-stone-200/80 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-600 text-[#1C1917] dark:text-white"
                      }`}
                    >
                      {/* Passed checkbox */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompleted(pmod.module_id);
                        }}
                        title={isDone ? L.markOpen : L.markPassed}
                        aria-label={isDone ? L.markOpen : L.markPassed}
                        aria-pressed={isDone}
                        className={`w-4 h-4 shrink-0 rounded border flex items-center justify-center transition-all cursor-pointer ${
                          isDone
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "border-stone-300 dark:border-stone-600 hover:border-emerald-500 bg-white dark:bg-[#141312]"
                        }`}
                      >
                        {isDone && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                      </button>

                      <div className="space-y-0.5 truncate flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] font-bold text-stone-500 dark:text-stone-400">
                            {pmod.module_id}
                          </span>
                          {conflictMsg && (
                            <span title={conflictMsg} className="text-rose-600 dark:text-rose-400">
                              <AlertTriangle className="w-3 h-3" />
                            </span>
                          )}
                          {isPri && (
                            <span
                              className="text-[10px] text-amber-500 leading-none"
                              title={t?.studyPlan?.badgeCareer || "Kariyer Hedefi"}
                            >
                              ★
                            </span>
                          )}
                          {!isPri && isMandatory && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#1C1917] dark:bg-stone-300 shrink-0" title={t?.studyPlan?.badgeMandatory || "Pflicht"} />
                          )}
                        </div>
                        <p
                          className={`font-medium text-[11px] truncate ${
                            isDone
                              ? "line-through text-stone-400 dark:text-stone-500"
                              : "text-[#1C1917] dark:text-stone-100"
                          }`}
                        >
                          {pmod.module.title}
                        </p>
                      </div>

                      <div className="shrink-0 flex items-center gap-1">
                        {isDone ? (
                          <select
                            value={grades[pmod.module_id] || ""}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => {
                              e.stopPropagation();
                              handleSetGrade(pmod.module_id, e.target.value);
                            }}
                            title={L.gradePlaceholder}
                            aria-label={L.gradePlaceholder}
                            className="font-mono font-bold text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#141312] text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800 cursor-pointer focus:outline-none"
                          >
                            <option value="">{L.gradePlaceholder}</option>
                            {GERMAN_GRADES.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        ) : onMoveModuleSemester ? (
                          <select
                            value={pmod.semester}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => {
                              e.stopPropagation();
                              onMoveModuleSemester(pmod.module_id, Number(e.target.value));
                            }}
                            title={L.moveSemesterTitle}
                            aria-label={L.moveSemesterTitle}
                            className="font-mono font-semibold text-[10px] px-1 py-0.5 rounded bg-[#FAF9F5] dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200/80 dark:border-stone-700 cursor-pointer focus:outline-none"
                          >
                            {semList.map((s) => (
                              <option key={s} value={s}>
                                S{s}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-[10px] text-stone-400">
                            {pmod.catalog.replace("katalog", "")}
                          </span>
                        )}

                        <span className="font-mono font-semibold text-[10px] px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                          {pmod.module.credits} LP
                        </span>

                        {onRemoveModuleFromPlan && !isThesis && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onRemoveModuleFromPlan(pmod.module_id);
                            }}
                            title={L.removeModuleTitle}
                            aria-label={L.removeModuleTitle}
                            className="opacity-0 group-hover:opacity-100 p-1 rounded text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-all cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <ExportPlanModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        plan={plan}
        validation={validation}
        career={career}
        profileName={profileName}
        startTurnus={startTurnus}
        t={t}
        locale={locale}
      />
    </div>
  );
}
