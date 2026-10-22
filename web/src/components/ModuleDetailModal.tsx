"use client";

import React, { useEffect, useMemo } from "react";
import { Module } from "@/types/curriculum";
import { X, Clock, Award, BookOpen, AlertCircle, CheckCircle2, User, Building, Layers, ArrowRight, GitBranch, Calendar, Plus, Trash2 } from "lucide-react";
import { Translations } from "@/locales";

interface ModuleDetailModalProps {
  module: Module | null;
  onClose: () => void;
  onHighlightPrereqs?: (modId: string) => void;
  onSelectModule?: (modId: string) => void;
  allModulesMap?: Map<string, Module>;
  t?: Translations;
  plannedSemester?: number | null;
  standardSemesters?: number;
  onAddOrMoveInPlan?: (module: Module, semester: number) => void;
  onRemoveFromPlan?: (moduleId: string) => void;
}

export function ModuleDetailModal({
  module,
  onClose,
  onSelectModule,
  allModulesMap,
  t,
  plannedSemester = null,
  standardSemesters = 6,
  onAddOrMoveInPlan,
  onRemoveFromPlan,
}: ModuleDetailModalProps) {
  useEffect(() => {
    if (!module) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [module, onClose]);

  const unlockedModules = useMemo(() => {
    if (!module || !allModulesMap) return [];
    const list: { mod: Module; type: "hard" | "recommended" }[] = [];
    allModulesMap.forEach((candidate) => {
      if (candidate.id === module.id) return;
      const isHard = candidate.prerequisites?.hard?.includes(module.id);
      const isRec = candidate.prerequisites?.recommended?.includes(module.id);
      if (isHard) list.push({ mod: candidate, type: "hard" });
      else if (isRec) list.push({ mod: candidate, type: "recommended" });
    });
    return list;
  }, [module, allModulesMap]);

  if (!module) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-2xl shadow-xl overflow-hidden font-sans text-[#121212] dark:text-[#F5F5F5] transition-colors"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between p-5 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] transition-colors">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#121212] dark:bg-white text-white dark:text-[#121212]">
                {module.id}
              </span>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F1EDE2] dark:bg-[#262626] text-[#121212] dark:text-[#F5F5F5] border border-[#E6E0D2] dark:border-[#333333]">
                {module.credits} {t?.moduleModal?.credits || "LP (ECTS)"}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-white dark:bg-[#222222] text-[#121212] dark:text-[#E5E5E5] border border-[#E6E0D2] dark:border-[#333333]">
                {module.turnus}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-white dark:bg-[#222222] text-[#666666] dark:text-[#A3A3A3] border border-[#E6E0D2] dark:border-[#333333]">
                {module.language}
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#121212] dark:text-white">{module.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-sm text-[#444444] dark:text-[#D4D4D4]">
          {/* Quick Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] flex items-center gap-2.5">
              <User className="w-4 h-4 text-[#121212] dark:text-[#E5E5E5] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">{t?.moduleModal?.responsible || "Sorumlu"}</p>
                <p className="font-semibold text-[#121212] dark:text-white text-xs truncate">
                  {/^(prof|dr\.|lehrstuhl|prüfung|modul|dozent|studien)/i.test(module.responsible || "")
                    ? module.responsible
                    : `Prof. ${module.responsible}`}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#121212] dark:text-[#E5E5E5] shrink-0" />
              <div>
                <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">{t?.moduleModal?.workload || "Workload"}</p>
                <p className="font-semibold text-[#121212] dark:text-white text-xs">{module.workload_hours.total}h ({module.sws} SWS)</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] flex items-center gap-2.5">
              <Award className="w-4 h-4 text-[#121212] dark:text-[#E5E5E5] shrink-0" />
              <div>
                <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">{t?.moduleModal?.examType || "Sınav Biçimi"}</p>
                <p className="font-semibold text-[#121212] dark:text-white text-xs">{module.exam.type}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] flex items-center gap-2.5">
              <Building className="w-4 h-4 text-[#121212] dark:text-[#E5E5E5] shrink-0" />
              <div>
                <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">{t?.moduleModal?.faculty || "Fakülte"}</p>
                <p className="font-semibold text-[#121212] dark:text-white text-xs truncate max-w-[100px]">{module.faculty}</p>
              </div>
            </div>
          </div>

          {/* Sınav Detayı */}
          <div className="p-3.5 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] space-y-1">
            <h4 className="text-xs font-semibold text-[#121212] dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5]" />
              {t?.moduleModal?.examDetails || "Sınav ve Değerlendirme Esasları"}
            </h4>
            <p className="text-xs text-[#555555] dark:text-[#CCCCCC] leading-relaxed">{module.exam.details || t?.moduleModal?.examDefault || "Modulhandbuch genel sınav esasları geçerlidir."}</p>
          </div>

          {/* Önkoşullar (Interactive Prerequisite Links) */}
          <div className="p-3.5 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] space-y-2.5">
            <h4 className="text-xs font-semibold text-[#121212] dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5]" />
              {t?.moduleModal?.prerequisites || "Önkoşullar & Tavsiye Edilen Dersler"}
            </h4>
            <p className="text-xs text-[#666666] dark:text-[#A3A3A3] italic">{module.prerequisites.raw}</p>
            {module.prerequisites.hard && module.prerequisites.hard.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-[#121212] dark:text-white">{t?.moduleModal?.mandatoryPrereq || "Zorunlu Önkoşul (Hard):"}</span>
                {module.prerequisites.hard.map((req) => {
                  const targetMod = allModulesMap?.get(req);
                  return targetMod && onSelectModule ? (
                    <button
                      key={req}
                      type="button"
                      onClick={() => onSelectModule(req)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-lg bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold transition-colors cursor-pointer shadow-2xs"
                    >
                      <span>{req}</span>
                      <span className="font-sans font-normal opacity-90 truncate max-w-[160px]">· {targetMod.title}</span>
                      <ArrowRight className="w-3 h-3 shrink-0" />
                    </button>
                  ) : (
                    <span key={req} className="font-mono text-xs px-2 py-0.5 rounded bg-[#121212] dark:bg-white text-white dark:text-[#121212]">
                      {req}
                    </span>
                  );
                })}
              </div>
            )}
            {module.prerequisites.recommended && module.prerequisites.recommended.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-[#555555] dark:text-[#A3A3A3]">{t?.moduleModal?.recommendedPrereq || "Tavsiye Edilen:"}</span>
                {module.prerequisites.recommended.map((req) => {
                  const targetMod = allModulesMap?.get(req);
                  return targetMod && onSelectModule ? (
                    <button
                      key={req}
                      type="button"
                      onClick={() => onSelectModule(req)}
                      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-[#262626] hover:border-[#121212] dark:hover:border-white text-[#121212] dark:text-[#E5E5E5] border border-[#E6E0D2] dark:border-[#333333] font-medium transition-colors cursor-pointer"
                    >
                      <span className="font-mono font-bold">{req}</span>
                      <span className="truncate max-w-[160px]">· {targetMod.title}</span>
                      <ArrowRight className="w-3 h-3 shrink-0" />
                    </button>
                  ) : (
                    <span key={req} className="text-xs px-2 py-0.5 rounded bg-white dark:bg-[#262626] text-[#121212] dark:text-[#E5E5E5] border border-[#E6E0D2] dark:border-[#333333]">
                      {req}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Unlocked Follow-up Modules (Folgemodule) */}
          {unlockedModules.length > 0 && (
            <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
              <h4 className="text-xs font-semibold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Folgemodule ({unlockedModules.length})</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {unlockedModules.map(({ mod, type }) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onSelectModule?.(mod.id)}
                    className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-[#1C1C1C] hover:border-emerald-500 border border-emerald-200 dark:border-emerald-800 text-[#121212] dark:text-white transition-all cursor-pointer shadow-2xs"
                  >
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{mod.id}</span>
                    <span className="truncate max-w-[180px]">{mod.title}</span>
                    {type === "hard" && (
                      <span className="text-[9px] px-1 py-0.2 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold">
                        Pflicht
                      </span>
                    )}
                    <ArrowRight className="w-3 h-3 text-emerald-600 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Lehrinhalte (İçerik) */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-[#121212] dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5]" />
              {t?.moduleModal?.syllabus || "Ders İçeriği (Lehrinhalte)"}
            </h4>
            <p className="text-xs text-[#444444] dark:text-[#D4D4D4] leading-relaxed bg-[#F8F6F0] dark:bg-[#1C1C1C] p-3.5 rounded-xl border border-[#E6E0D2] dark:border-[#2D2D2D]">
              {module.content}
            </p>
          </div>

          {/* Kompetenzen (Yetkinlikler) */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-[#121212] dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5]" />
              {t?.moduleModal?.competencies || "Kazanılan Yetkinlikler (Kompetenzen)"}
            </h4>
            <p className="text-xs text-[#444444] dark:text-[#D4D4D4] leading-relaxed bg-[#F8F6F0] dark:bg-[#1C1C1C] p-3.5 rounded-xl border border-[#E6E0D2] dark:border-[#2D2D2D]">
              {module.competencies}
            </p>
          </div>

          {/* Verwendbarkeit (Kullanılabilirlik) */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[#121212] dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5]" />
              {t?.moduleModal?.profileUsage || "Profillerdeki Yeri & Kategori"}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.entries(module.verwendbarkeit).map(([prof, cat]) => (
                <div key={prof} className="text-xs p-2 rounded-lg bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] flex justify-between items-center">
                  <span className="text-[#444444] dark:text-[#A3A3A3]">{prof}</span>
                  <span className="font-bold text-[#121212] dark:text-white">{cat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Kariyer Etiketleri */}
          {module.career_tags && module.career_tags.length > 0 && (
            <div className="pt-2">
              <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] mb-1.5">{t?.moduleModal?.careerTagsLabel || "Sektör Yetkinlik Etiketleri:"}</p>
              <div className="flex flex-wrap gap-1.5">
                {module.career_tags.map((tag, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-0.5 rounded-full bg-[#F1EDE2] dark:bg-[#262626] text-[#121212] dark:text-[#E5E5E5] border border-[#E6E0D2] dark:border-[#333333] font-mono">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex flex-wrap items-center justify-between gap-2 transition-colors">
          {onAddOrMoveInPlan ? (
            <div className="flex flex-wrap items-center gap-2">
              {plannedSemester ? (
                <>
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-xs font-bold text-emerald-900 dark:text-emerald-300">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Studienplan:</span>
                    <select
                      value={plannedSemester}
                      onChange={(e) => onAddOrMoveInPlan(module, Number(e.target.value))}
                      className="bg-transparent font-mono font-extrabold focus:outline-none cursor-pointer"
                    >
                      {Array.from({ length: Math.max(3, standardSemesters) }, (_, i) => i + 1).map((s) => (
                        <option key={s} value={s} className="bg-white dark:bg-[#1C1C1C] text-[#121212] dark:text-white">
                          {s}. Semester
                        </option>
                      ))}
                    </select>
                  </div>
                  {onRemoveFromPlan && !module.id.toLowerCase().includes("thesis") && (
                    <button
                      type="button"
                      onClick={() => {
                        onRemoveFromPlan(module.id);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#222222] hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-[#E6E0D2] dark:border-[#333333] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Aus Plan entfernen</span>
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const targetSem =
                      Number(module.semester_recommended) >= 1 && Number(module.semester_recommended) <= standardSemesters
                        ? Number(module.semester_recommended)
                        : 1;
                    onAddOrMoveInPlan(module, targetSem);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Zum Studienplan hinzufügen ({Number(module.semester_recommended) || 1}. Sem.)</span>
                </button>
              )}
            </div>
          ) : (
            <div />
          )}

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#121212] dark:bg-white text-white dark:text-[#121212] hover:bg-[#262626] dark:hover:bg-[#E5E5E5] transition-colors shadow-xs cursor-pointer"
          >
            {t?.moduleModal?.close || "Kapat"}
          </button>
        </div>
      </div>
    </div>
  );
}
