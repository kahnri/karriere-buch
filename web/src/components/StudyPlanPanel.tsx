"use client";

import React from "react";
import { PlannedModule, ValidationStatus, CareerTarget } from "@/types/curriculum";
import { CheckCircle2, AlertTriangle, Calendar, Award, Sparkles, Download, ArrowRight, BarChart3 } from "lucide-react";
import { Translations } from "@/locales";

interface StudyPlanPanelProps {
  plan: PlannedModule[];
  validation: ValidationStatus;
  career: CareerTarget | null;
  profileName: string;
  startTurnus: "WiSe" | "SoSe";
  onSelectModule: (id: string) => void;
  onOpenIndustryAnalysis?: () => void;
  t?: Translations;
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
}: StudyPlanPanelProps) {
  const getSemModules = (sem: number) => plan.filter((p) => p.semester === sem);

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(plan, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `KarriereBuch_Plan_${profileName.replace(/\s+/g, "_")}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="w-full lg:w-[420px] bg-white border-l border-[#E6E0D2] flex flex-col h-full overflow-hidden text-[#121212] font-sans">
      {/* Panel Header */}
      <div className="p-4 border-b border-[#E6E0D2] bg-[#F8F6F0] space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#121212]" />
            <h3 className="font-bold text-sm text-[#121212]">{t?.studyPlan?.title || "Kariyer Dönem Planı"}</h3>
          </div>
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-lg bg-white hover:bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2] transition-colors shadow-2xs font-medium"
            title={t?.studyPlan?.exportTitle || "Planı JSON Olarak İndir"}
          >
            <Download className="w-3 h-3 text-[#121212]" />
            <span>{t?.studyPlan?.exportBtn || "Dışa Aktar"}</span>
          </button>
        </div>

        {/* Career Badge */}
        {career && (
          <div className="p-2.5 rounded-xl bg-[#F1EDE2] border border-[#E6E0D2] text-xs">
            <div className="flex items-center gap-1.5 text-[#121212] font-semibold mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-[#121212]" />
              <span className="truncate">{career.title}</span>
            </div>
            <p className="text-[11px] text-[#666666] line-clamp-1">{career.description}</p>

            {onOpenIndustryAnalysis && (
              <button
                onClick={onOpenIndustryAnalysis}
                className="mt-2 w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#F8F6F0] border border-amber-300 text-[11px] font-bold text-[#121212] transition-colors shadow-2xs group cursor-pointer"
              >
                <span className="flex items-center gap-1.5 text-amber-950">
                  <BarChart3 className="w-3.5 h-3.5 text-amber-600" />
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
              ? "bg-white border-2 border-[#121212] text-[#121212] shadow-2xs"
              : "bg-[#F1EDE2] border border-[#D5CCBA] text-[#555555]"
          }`}
        >
          {validation.isValid ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#121212] shrink-0" />
              <span>{t?.studyPlan?.compliantPill || "%100 Prüfungsordnung Uyumlu"} ({validation.totalCredits} ECTS)</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-[#555555] shrink-0" />
              <span>{validation.errors[0] || t?.studyPlan?.missingCredits || "Eksik Krediler Bulunuyor"}</span>
            </>
          )}
        </div>
      </div>

      {/* Semester Modules List (Dynamically renders 1..6 for Bachelor, 1..3 for Master) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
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
              <div key={sem} className="rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] overflow-hidden shadow-2xs">
                <div className="px-3 py-2 bg-white border-b border-[#E6E0D2] flex items-center justify-between text-xs">
                  <span className="font-bold text-[#121212]">
                    {sem}. {t?.studyPlan?.semester || "Semester"} ({semTurnus})
                  </span>
                  <span className={`font-mono font-semibold px-2 py-0.5 rounded text-[11px] border ${
                    semLp >= 25 ? "bg-emerald-50 text-emerald-800 border-emerald-300" : "bg-[#F1EDE2] text-[#121212] border-[#E6E0D2]"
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
                          ? "bg-[#FFFDF7] border-1.5 border-amber-400 hover:border-amber-600 text-[#121212] shadow-2xs"
                          : isMandatory
                          ? "bg-white border-1.5 border-[#121212] text-[#121212]"
                          : "bg-white border-[#CBD5E1] hover:border-[#94A3B8] text-[#121212]"
                      }`}
                    >
                      <div className="space-y-0.5 truncate pr-2">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11px] font-bold text-[#121212]">{pmod.module_id}</span>
                          {isPri ? (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300 font-bold flex items-center gap-0.5">
                              {t?.studyPlan?.badgeCareer || "✨ Kariyer"}
                            </span>
                          ) : isMandatory ? (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#121212] text-white font-semibold">
                              {t?.studyPlan?.badgeMandatory || "Pflicht"}
                            </span>
                          ) : (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                              {t?.studyPlan?.badgeCore || "Fachmodul"}
                            </span>
                          )}
                        </div>
                        <p className="font-medium text-[11px] truncate text-[#121212]">{pmod.module.title}</p>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5">
                        <span className="text-[10px] text-[#737373]">{pmod.catalog.replace("katalog", "")}</span>
                        <span className="font-mono font-bold text-[11px] px-1.5 py-0.5 rounded bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2]">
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
  </div>
);
}
