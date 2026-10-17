"use client";

import React, { useEffect, useMemo, useState } from "react";
import { PlannedModule, ValidationStatus, CareerTarget } from "@/types/curriculum";
import { CheckCircle2, AlertTriangle, Calendar, Sparkles, Download, BarChart3, Check, RotateCcw, Trophy } from "lucide-react";
import { Translations } from "@/locales";
import { ExportPlanModal } from "@/components/export/ExportPlanModal";

interface StudyPlanPanelProps {
  plan: PlannedModule[];
  validation: ValidationStatus;
  career: CareerTarget | null;
  profileName: string;
  startTurnus: "WiSe" | "SoSe";
  onSelectModule: (id: string) => void;
  onOpenIndustryAnalysis?: () => void;
  t?: Translations;
  locale?: string;
  /** Unique key per curriculum so progress is stored separately per program */
  storageKey?: string;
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
    hint: "Tipp: Hake bestandene Module ab & trage deine Note ein, um deinen ECTS-Schnitt zu berechnen.",
    graduated: "Alle Module bestanden – herzlichen Glückwunsch!",
    avgGrade: "Ø Note",
    gradePlaceholder: "Note",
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
    hint: "İpucu: Geçtiğin dersleri işaretle ve AKTS ağırlıklı ortalamanı görmek için notunu seç.",
    graduated: "Tüm dersler tamamlandı – tebrikler!",
    avgGrade: "Ø Not",
    gradePlaceholder: "Not",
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
    hint: "Tip: Tick off passed modules & enter your grade to compute your ECTS-weighted GPA.",
    graduated: "All modules passed – congratulations!",
    avgGrade: "Ø Grade",
    gradePlaceholder: "Grade",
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
  t,
  locale = "de",
  storageKey = "default",
}: StudyPlanPanelProps) {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [grades, setGrades] = useState<Record<string, string>>({});
  const L = progressLabels[locale] || progressLabels.de;
  const lsKey = `kb_completed_${storageKey}`;
  const lsGradesKey = `kb_grades_${storageKey}`;

  // Load persisted progress & grades per curriculum
  useEffect(() => {
    try {
      const raw = localStorage.getItem(lsKey);
      setCompleted(new Set(raw ? (JSON.parse(raw) as string[]) : []));
    } catch {
      setCompleted(new Set());
    }
    try {
      const rawGrades = localStorage.getItem(lsGradesKey);
      setGrades(rawGrades ? (JSON.parse(rawGrades) as Record<string, string>) : {});
    } catch {
      setGrades({});
    }
  }, [lsKey, lsGradesKey]);

  const persist = (next: Set<string>) => {
    setCompleted(next);
    try {
      localStorage.setItem(lsKey, JSON.stringify(Array.from(next)));
    } catch {
      /* storage unavailable – keep in memory only */
    }
  };

  const persistGrades = (next: Record<string, string>) => {
    setGrades(next);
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
      persist(new Set());
      persistGrades({});
    }
  };

  const getSemModules = (sem: number) => plan.filter((p) => p.semester === sem);

  const { totalCredits, doneCredits, doneCount, weightedAvg } = useMemo(() => {
    let total = 0;
    let done = 0;
    let count = 0;
    let gradePointsSum = 0;
    let gradedCreditsSum = 0;

    for (const p of plan) {
      const c = Number(p.module.credits) || 0;
      total += c;
      if (completed.has(p.module_id)) {
        done += c;
        count += 1;
        const g = parseFloat(grades[p.module_id]);
        if (!isNaN(g) && g >= 1.0 && g <= 4.0 && c > 0) {
          gradePointsSum += g * c;
          gradedCreditsSum += c;
        }
      }
    }
    const avg = gradedCreditsSum > 0 ? (gradePointsSum / gradedCreditsSum).toFixed(2) : null;
    return { totalCredits: total, doneCredits: done, doneCount: count, weightedAvg: avg };
  }, [plan, completed, grades]);

  const percent = totalCredits > 0 ? Math.round((doneCredits / totalCredits) * 100) : 0;

  const semList = useMemo(() => {
    const semKeys = Object.keys(validation.creditsBySemester || {})
      .map(Number)
      .filter((n) => !isNaN(n));
    const maxSem = Math.max(3, ...semKeys, ...plan.map((p) => p.semester));
    return Array.from({ length: maxSem }, (_, i) => i + 1);
  }, [validation.creditsBySemester, plan]);

  // First semester that still has open modules = "current" semester
  const currentSem = useMemo(() => {
    if (completed.size === 0) return null;
    for (const sem of semList) {
      const mods = getSemModules(sem);
      if (mods.length > 0 && mods.some((m) => !completed.has(m.module_id))) return sem;
    }
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [semList, plan, completed]);

  return (
    <div className="w-full lg:w-[420px] bg-white dark:bg-[#141414] border-l border-[#E6E0D2] dark:border-[#262626] flex flex-col h-full overflow-hidden text-[#121212] dark:text-[#F5F5F5] font-sans transition-colors">
      {/* Panel Header */}
      <div className="p-4 border-b border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#181818] space-y-2.5 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#121212] dark:text-white" />
            <h3 className="font-bold text-sm text-[#121212] dark:text-white">{t?.studyPlan?.title || "Kariyer Dönem Planı"}</h3>
          </div>
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-lg bg-white dark:bg-[#222222] hover:bg-[#F1EDE2] dark:hover:bg-[#2C2C2C] text-[#121212] dark:text-[#F5F5F5] border border-[#E6E0D2] dark:border-[#333333] transition-colors shadow-2xs font-semibold cursor-pointer"
            title={t?.studyPlan?.exportTitle || "Planı PDF, iCal veya Excel Olarak Dışa Aktar"}
          >
            <Download className="w-3 h-3 text-[#121212] dark:text-[#F5F5F5]" />
            <span>{t?.studyPlan?.exportBtn || "Dışa Aktar"}</span>
          </button>
        </div>

        {/* Degree Progress & ECTS-Weighted Grade Tracker */}
        <div className="p-3 rounded-xl bg-white dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#333333] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold flex items-center gap-1.5">
              <Trophy className={`w-3.5 h-3.5 ${percent === 100 ? "text-amber-500" : "text-[#E5322D]"}`} />
              {L.progress}
            </span>
            <div className="flex items-center gap-1.5">
              {weightedAvg && (
                <span className="font-mono font-bold text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  {L.avgGrade}: {weightedAvg}
                </span>
              )}
              <span className="font-mono font-semibold text-[11px] text-[#555555] dark:text-[#A3A3A3]">
                {doneCredits.toFixed(0)} / {totalCredits.toFixed(0)} LP · {percent}%
              </span>
              {completed.size > 0 && (
                <button
                  onClick={handleReset}
                  title={L.reset}
                  aria-label={L.reset}
                  className="p-1 rounded-md text-[#888888] hover:text-[#E5322D] hover:bg-[#F1EDE2] dark:hover:bg-[#2A2A2A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
          <div
            className="w-full h-2 rounded-full bg-[#F1EDE2] dark:bg-[#2A2A2A] overflow-hidden"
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
          <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">
            {percent === 100
              ? L.graduated
              : completed.size === 0
              ? L.hint
              : `${doneCount} / ${plan.length} Module ${L.passed}`}
          </p>
        </div>

        {/* Career Badge */}
        {career && (
          <div className="p-2.5 rounded-xl bg-[#F1EDE2] dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#333333] text-xs">
            <div className="flex items-center gap-1.5 text-[#121212] dark:text-white font-semibold mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-[#121212] dark:text-amber-400" />
              <span className="truncate">{career.title}</span>
            </div>
            <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] line-clamp-1">{career.description}</p>

            {onOpenIndustryAnalysis && (
              <button
                onClick={onOpenIndustryAnalysis}
                className="mt-2 w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#262626] hover:bg-[#F8F6F0] dark:hover:bg-[#2E2E2E] border border-amber-300 dark:border-amber-700 text-[11px] font-bold text-[#121212] dark:text-white transition-colors shadow-2xs group cursor-pointer"
              >
                <span className="flex items-center gap-1.5 text-amber-950 dark:text-amber-300">
                  <BarChart3 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>{t?.industry?.openFromStudyPlan || "Sektör Uyum Raporunu İncele (PRO)"}</span>
                </span>
                <span className="text-[8px] px-1 py-0.2 rounded bg-amber-400 text-amber-950 uppercase font-black">
                  PRO
                </span>
              </button>
            )}
          </div>
        )}

        {/* Validation Status Pill */}
        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold ${
            validation.isValid
              ? "bg-white dark:bg-[#1F1F1F] border-2 border-[#121212] dark:border-white text-[#121212] dark:text-white shadow-2xs"
              : "bg-[#F1EDE2] dark:bg-[#222222] border border-[#D5CCBA] dark:border-[#333333] text-[#555555] dark:text-[#A3A3A3]"
          }`}
        >
          {validation.isValid ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#121212] dark:text-emerald-400 shrink-0" />
              <span>{t?.studyPlan?.compliantPill || "%100 Prüfungsordnung Uyumlu"} ({validation.totalCredits} ECTS)</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-[#555555] dark:text-amber-400 shrink-0" />
              <span>{validation.errors[0] || t?.studyPlan?.missingCredits || "Eksik Krediler Bulunuyor"}</span>
            </>
          )}
        </div>
      </div>

      {/* Semester Modules List (Dynamically renders 1..6 for Bachelor, 1..3 for Master) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white dark:bg-[#141414] transition-colors">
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

          return (
            <div
              key={sem}
              className={`rounded-xl bg-[#F8F6F0] dark:bg-[#181818] border overflow-hidden shadow-2xs transition-colors ${
                isCurrent
                  ? "border-[#E5322D] ring-2 ring-[#E5322D]/15"
                  : semDone
                  ? "border-emerald-300 dark:border-emerald-800"
                  : "border-[#E6E0D2] dark:border-[#262626]"
              }`}
            >
              <div className="px-3 py-2 bg-white dark:bg-[#1C1C1C] border-b border-[#E6E0D2] dark:border-[#2D2D2D] flex items-center justify-between text-xs transition-colors">
                <span className="font-bold text-[#121212] dark:text-white flex items-center gap-1.5">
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
                <span className={`font-mono font-semibold px-2 py-0.5 rounded text-[11px] border ${
                  semLp >= 25
                    ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700"
                    : "bg-[#F1EDE2] dark:bg-[#262626] text-[#121212] dark:text-[#F5F5F5] border-[#E6E0D2] dark:border-[#3E3E3E]"
                }`}>
                  {semLp.toFixed(0)} LP
                </span>
              </div>

              <div className="p-2 space-y-1.5">
                {semModules.map((pmod) => {
                  const isPri = pmod.is_priority_career;
                  const isMandatory = pmod.catalog.toLowerCase().includes("pflicht");
                  const isDone = completed.has(pmod.module_id);
                  return (
                    <div
                      key={pmod.module_id}
                      onClick={() => onSelectModule(pmod.module_id)}
                      className={`p-2.5 rounded-lg transition-all cursor-pointer flex items-center justify-between gap-2 text-xs border ${
                        isDone
                          ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900 text-[#121212] dark:text-white"
                          : isPri
                          ? "bg-[#FFFDF7] dark:bg-[#201A12] border-1.5 border-amber-400 dark:border-amber-600/70 hover:border-amber-600 dark:hover:border-amber-400 text-[#121212] dark:text-white shadow-2xs"
                          : isMandatory
                          ? "bg-white dark:bg-[#1E1E1E] border-1.5 border-[#121212] dark:border-[#444444] text-[#121212] dark:text-white"
                          : "bg-white dark:bg-[#1A1A1A] border-[#CBD5E1] dark:border-[#2E2E2E] hover:border-[#94A3B8] dark:hover:border-[#555555] text-[#121212] dark:text-white"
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
                        className={`w-5 h-5 shrink-0 rounded-md border-2 flex items-center justify-center transition-all cursor-pointer ${
                          isDone
                            ? "bg-emerald-500 border-emerald-500 text-white scale-105"
                            : "border-[#CBD5E1] dark:border-[#444444] hover:border-emerald-500 bg-white dark:bg-[#141414]"
                        }`}
                      >
                        {isDone && <Check className="w-3 h-3" strokeWidth={3} />}
                      </button>

                      <div className="space-y-0.5 truncate flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11px] font-bold text-[#121212] dark:text-white">{pmod.module_id}</span>
                          {isPri ? (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700 font-bold flex items-center gap-0.5">
                              {t?.studyPlan?.badgeCareer || "✨ Kariyer"}
                            </span>
                          ) : isMandatory ? (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#121212] dark:bg-white text-white dark:text-[#121212] font-semibold">
                              {t?.studyPlan?.badgeMandatory || "Pflicht"}
                            </span>
                          ) : (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-medium">
                              {t?.studyPlan?.badgeCore || "Fachmodul"}
                            </span>
                          )}
                        </div>
                        <p className={`font-medium text-[11px] truncate ${isDone ? "line-through text-[#737373] dark:text-[#8A8A8A]" : "text-[#121212] dark:text-[#E5E5E5]"}`}>
                          {pmod.module.title}
                        </p>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5">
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
                            className="font-mono font-bold text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#141414] text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500"
                          >
                            <option value="">{L.gradePlaceholder}</option>
                            {GERMAN_GRADES.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">{pmod.catalog.replace("katalog", "")}</span>
                        )}
                        <span className="font-mono font-bold text-[11px] px-1.5 py-0.5 rounded bg-[#F1EDE2] dark:bg-[#262626] text-[#121212] dark:text-[#E5E5E5] border border-[#E6E0D2] dark:border-[#3E3E3E]">
                          {pmod.module.credits} LP
                        </span>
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
