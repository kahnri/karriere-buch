"use client";

import React, { useState } from "react";
import { PlannedModule, ValidationStatus, CareerTarget } from "@/types/curriculum";
import { CheckCircle2, AlertTriangle, Calendar, Award, Sparkles, Download, ArrowRight, BarChart3 } from "lucide-react";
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
}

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
}: StudyPlanPanelProps) {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const getSemModules = (sem: number) => plan.filter((p) => p.semester === sem);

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
        {(() => {
          const semKeys = Object.keys(validation.creditsBySemester || {})
            .map(Number)
            .filter((n) => !isNaN(n));
          const maxSem = Math.max(3, ...semKeys, ...plan.map((p) => p.semester));
          const semList = Array.from({ length: maxSem }, (_, i) => i + 1);

          return semList.map((sem) => {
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

            return (
              <div key={sem} className="rounded-xl bg-[#F8F6F0] dark:bg-[#181818] border border-[#E6E0D2] dark:border-[#262626] overflow-hidden shadow-2xs transition-colors">
                <div className="px-3 py-2 bg-white dark:bg-[#1C1C1C] border-b border-[#E6E0D2] dark:border-[#2D2D2D] flex items-center justify-between text-xs transition-colors">
                  <span className="font-bold text-[#121212] dark:text-white">
                    {sem}. {t?.studyPlan?.semester || "Semester"} ({semTurnus})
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
                    return (
                      <div
                        key={pmod.module_id}
                        onClick={() => onSelectModule(pmod.module_id)}
                        className={`p-2.5 rounded-lg transition-all cursor-pointer flex items-center justify-between text-xs border ${
                          isPri
                            ? "bg-[#FFFDF7] dark:bg-[#201A12] border-1.5 border-amber-400 dark:border-amber-600/70 hover:border-amber-600 dark:hover:border-amber-400 text-[#121212] dark:text-white shadow-2xs"
                            : isMandatory
                            ? "bg-white dark:bg-[#1E1E1E] border-1.5 border-[#121212] dark:border-[#444444] text-[#121212] dark:text-white"
                            : "bg-white dark:bg-[#1A1A1A] border-[#CBD5E1] dark:border-[#2E2E2E] hover:border-[#94A3B8] dark:hover:border-[#555555] text-[#121212] dark:text-white"
                        }`}
                      >
                        <div className="space-y-0.5 truncate pr-2">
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
                          <p className="font-medium text-[11px] truncate text-[#121212] dark:text-[#E5E5E5]">{pmod.module.title}</p>
                        </div>

                        <div className="shrink-0 flex items-center gap-1.5">
                          <span className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">{pmod.catalog.replace("katalog", "")}</span>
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
          });
        })()}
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
