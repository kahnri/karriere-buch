"use client";

import React from "react";
import { Module } from "@/types/curriculum";
import { X, Clock, Award, BookOpen, AlertCircle, CheckCircle2, User, Building, Layers } from "lucide-react";
import { Translations } from "@/locales";

interface ModuleDetailModalProps {
  module: Module | null;
  onClose: () => void;
  onHighlightPrereqs?: (modId: string) => void;
  t?: Translations;
}

export function ModuleDetailModal({ module, onClose, onHighlightPrereqs, t }: ModuleDetailModalProps) {
  if (!module) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-white border border-[#E6E0D2] rounded-2xl shadow-xl overflow-hidden font-sans text-[#121212]">
        {/* Modal Header */}
        <div className="flex items-start justify-between p-5 border-b border-[#E6E0D2] bg-[#F8F6F0]">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#121212] text-white">
                {module.id}
              </span>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2]">
                {module.credits} {t?.moduleModal?.credits || "LP (ECTS)"}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-white text-[#121212] border border-[#E6E0D2]">
                {module.turnus}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-white text-[#666666] border border-[#E6E0D2]">
                {module.language}
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#121212]">{module.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#737373] hover:text-[#121212] hover:bg-[#F1EDE2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-sm text-[#444444]">
          {/* Quick Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] flex items-center gap-2.5">
              <User className="w-4 h-4 text-[#121212] shrink-0" />
              <div>
                <p className="text-[11px] text-[#737373]">{t?.moduleModal?.responsible || "Sorumlu"}</p>
                <p className="font-semibold text-[#121212] text-xs">Prof. {module.responsible}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#121212] shrink-0" />
              <div>
                <p className="text-[11px] text-[#737373]">{t?.moduleModal?.workload || "Workload"}</p>
                <p className="font-semibold text-[#121212] text-xs">{module.workload_hours.total}h ({module.sws} SWS)</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] flex items-center gap-2.5">
              <Award className="w-4 h-4 text-[#121212] shrink-0" />
              <div>
                <p className="text-[11px] text-[#737373]">{t?.moduleModal?.examType || "Sınav Biçimi"}</p>
                <p className="font-semibold text-[#121212] text-xs">{module.exam.type}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] flex items-center gap-2.5">
              <Building className="w-4 h-4 text-[#121212] shrink-0" />
              <div>
                <p className="text-[11px] text-[#737373]">{t?.moduleModal?.faculty || "Fakülte"}</p>
                <p className="font-semibold text-[#121212] text-xs truncate max-w-[100px]">{module.faculty}</p>
              </div>
            </div>
          </div>

          {/* Sınav Detayı */}
          <div className="p-3.5 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] space-y-1">
            <h4 className="text-xs font-semibold text-[#121212] uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#121212]" />
              {t?.moduleModal?.examDetails || "Sınav ve Değerlendirme Esasları"}
            </h4>
            <p className="text-xs text-[#555555] leading-relaxed">{module.exam.details || t?.moduleModal?.examDefault || "Modulhandbuch genel sınav esasları geçerlidir."}</p>
          </div>

          {/* Önkoşullar */}
          <div className="p-3.5 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] space-y-2">
            <h4 className="text-xs font-semibold text-[#121212] uppercase tracking-wider flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-[#121212]" />
              {t?.moduleModal?.prerequisites || "Önkoşullar & Tavsiye Edilen Dersler"}
            </h4>
            <p className="text-xs text-[#666666] italic">{module.prerequisites.raw}</p>
            {module.prerequisites.hard && module.prerequisites.hard.length > 0 && (
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-[#121212]">{t?.moduleModal?.mandatoryPrereq || "Zorunlu Önkoşul (Hard):"}</span>
                {module.prerequisites.hard.map((req) => (
                  <span key={req} className="font-mono text-xs px-2 py-0.5 rounded bg-[#121212] text-white">
                    {req}
                  </span>
                ))}
              </div>
            )}
            {module.prerequisites.recommended && module.prerequisites.recommended.length > 0 && (
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-[#555555]">{t?.moduleModal?.recommendedPrereq || "Tavsiye Edilen:"}</span>
                {module.prerequisites.recommended.map((req) => (
                  <span key={req} className="text-xs px-2 py-0.5 rounded bg-white text-[#121212] border border-[#E6E0D2]">
                    {req}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Lehrinhalte (İçerik) */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-[#121212] uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#121212]" />
              {t?.moduleModal?.syllabus || "Ders İçeriği (Lehrinhalte)"}
            </h4>
            <p className="text-xs text-[#444444] leading-relaxed bg-[#F8F6F0] p-3.5 rounded-xl border border-[#E6E0D2]">
              {module.content}
            </p>
          </div>

          {/* Kompetenzen (Yetkinlikler) */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-[#121212] uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#121212]" />
              {t?.moduleModal?.competencies || "Kazanılan Yetkinlikler (Kompetenzen)"}
            </h4>
            <p className="text-xs text-[#444444] leading-relaxed bg-[#F8F6F0] p-3.5 rounded-xl border border-[#E6E0D2]">
              {module.competencies}
            </p>
          </div>

          {/* Verwendbarkeit (Kullanılabilirlik) */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[#121212] uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#121212]" />
              {t?.moduleModal?.profileUsage || "Profillerdeki Yeri & Kategori"}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.entries(module.verwendbarkeit).map(([prof, cat]) => (
                <div key={prof} className="text-xs p-2 rounded-lg bg-[#F8F6F0] border border-[#E6E0D2] flex justify-between items-center">
                  <span className="text-[#444444]">{prof}</span>
                  <span className="font-bold text-[#121212]">{cat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Kariyer Etiketleri */}
          {module.career_tags && module.career_tags.length > 0 && (
            <div className="pt-2">
              <p className="text-[11px] text-[#737373] mb-1.5">{t?.moduleModal?.careerTagsLabel || "Sektör Yetkinlik Etiketleri:"}</p>
              <div className="flex flex-wrap gap-1.5">
                {module.career_tags.map((tag, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-0.5 rounded-full bg-[#F1EDE2] text-[#121212] border border-[#E6E0D2] font-mono">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#E6E0D2] bg-[#F8F6F0] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#121212] text-white hover:bg-[#262626] transition-colors shadow-xs"
          >
            {t?.moduleModal?.close || "Kapat"}
          </button>
        </div>
      </div>
    </div>
  );
}
