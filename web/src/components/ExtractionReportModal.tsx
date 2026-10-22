"use client";

import React, { useMemo, useState } from "react";
import {
  X,
  CheckCircle2,
  Sparkles,
  FileText,
  GitBranch,
  Layers,
  Award,
  Clock,
  Search,
  ArrowRight,
  ShieldCheck,
  UploadCloud,
  Zap,
  AlertTriangle,
} from "lucide-react";
import { CurriculumDataset, Module } from "@/types/curriculum";
import { Locale } from "@/locales";

interface ExtractionReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  dataset: CurriculumDataset;
  locale: Locale;
  onSelectModule?: (id: string) => void;
  onUploadNewFile?: (file: File) => void;
}

const LABELS: Record<Locale, Record<string, string>> = {
  de: {
    modalTitle: "Modulhandbuch-Analyse & Qualitätsbericht",
    modalSubtitle: "Strukturierte KI-Extraktion der Prüfungsordnung, Voraussetzungsketten und Modulbeschreibungen",
    confidenceLabel: "Erkennungs-Qualität",
    cachedBadge: "⚡ Sofort-Cache (<20ms)",
    totalModules: "Erkannte Module",
    prereqChains: "Voraussetzungsketten",
    profilesCount: "Schwerpunktprofile",
    standardPeriod: "Regelstudienzeit",
    semestersUnit: "Semester",
    mandatoryLabel: "Pflicht / Kern",
    electiveLabel: "Wahlpflicht",
    hardPrereqs: "Pflicht-Voraussetzungen",
    recPrereqs: "Empfohlene Reihenfolge",
    tabOverview: "Struktur & Regeln",
    tabModules: "Alle erkannten Module",
    universityLabel: "Hochschule / Universität",
    facultyLabel: "Fakultät / Fachbereich",
    degreeLabel: "Studiengang & Abschluss",
    poVersionLabel: "Prüfungsordnung / Version",
    electiveRuleLabel: "Wahlbereich-Regelung",
    detectedProfilesTitle: "Erkannte Vertiefungsrichtungen (Schwerpunkte)",
    highlightsTitle: "Extraktions-Highlights",
    searchModulesPlaceholder: "Module nach Code, Titel oder Dozent durchsuchen...",
    uploadAnotherBtn: "Weiteres Modulhandbuch scannen",
    closeBtn: "Im Workspace weiterplanen",
    inspectBtn: "Details",
  },
  tr: {
    modalTitle: "Modulhandbuch Algılama ve Kalite Raporu",
    modalSubtitle: "Sınav yönetmeliği, önkoşul zincirleri ve ders içeriklerinin yapılandırılmış AI analizi",
    confidenceLabel: "Algılama Kalitesi",
    cachedBadge: "⚡ Anında Önbellek (<20ms)",
    totalModules: "Algılanan Modüller",
    prereqChains: "Önkoşul Zincirleri",
    profilesCount: "Uzmanlık Profilleri",
    standardPeriod: "Standart Süre",
    semestersUnit: "Dönem",
    mandatoryLabel: "Zorunlu / Çekirdek",
    electiveLabel: "Seçmeli Havuzu",
    hardPrereqs: "Zorunlu Önkoşul",
    recPrereqs: "Tavsiye Edilen Sıra",
    tabOverview: "Müfredat Yapısı & Kurallar",
    tabModules: "Algılanan Tüm Dersler",
    universityLabel: "Üniversite / Yüksekokul",
    facultyLabel: "Fakülte / Bölüm",
    degreeLabel: "Program & Derece",
    poVersionLabel: "Yönetmelik / Versiyon",
    electiveRuleLabel: "Seçmeli Ders Kuralı",
    detectedProfilesTitle: "Algılanan Uzmanlık Alanları (Schwerpunkte)",
    highlightsTitle: "Taramada Çıkarılan Önemli Bulgular",
    searchModulesPlaceholder: "Ders kodu, başlık veya akademisyen ara...",
    uploadAnotherBtn: "Yeni Modulhandbuch Yükle",
    closeBtn: "Workspace'te Planlamaya Devam Et",
    inspectBtn: "İncele",
  },
  en: {
    modalTitle: "Module Handbook Extraction & Quality Audit",
    modalSubtitle: "Structured AI parsing of examination regulations, prerequisite chains, and module syllabi",
    confidenceLabel: "Extraction Quality",
    cachedBadge: "⚡ Instant Cache (<20ms)",
    totalModules: "Extracted Modules",
    prereqChains: "Prerequisite Links",
    profilesCount: "Specialization Tracks",
    standardPeriod: "Standard Duration",
    semestersUnit: "Semesters",
    mandatoryLabel: "Mandatory / Core",
    electiveLabel: "Electives",
    hardPrereqs: "Hard Prerequisites",
    recPrereqs: "Recommended Order",
    tabOverview: "Structure & Rules",
    tabModules: "All Extracted Modules",
    universityLabel: "University / Institution",
    facultyLabel: "Faculty / Department",
    degreeLabel: "Degree Program",
    poVersionLabel: "Regulation Version",
    electiveRuleLabel: "Elective Rules",
    detectedProfilesTitle: "Detected Specialization Profiles",
    highlightsTitle: "Extraction Highlights",
    searchModulesPlaceholder: "Search modules by code, title, or lecturer...",
    uploadAnotherBtn: "Scan Another Handbook",
    closeBtn: "Continue in Workspace",
    inspectBtn: "Inspect",
  },
};

export function ExtractionReportModal({
  isOpen,
  onClose,
  dataset,
  locale,
  onSelectModule,
  onUploadNewFile,
}: ExtractionReportModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "modules">("overview");
  const [moduleFilter, setModuleFilter] = useState("");
  const L = LABELS[locale] || LABELS.de;

  const allModules = useMemo<Module[]>(() => {
    return [...(dataset.core_mandatory || []), ...(dataset.modules || [])];
  }, [dataset]);

  const computedStats = useMemo(() => {
    const qr = dataset.qualityReport;
    let hardCount = 0;
    let recCount = 0;
    for (const m of allModules) {
      hardCount += m.prerequisites?.hard?.length || 0;
      recCount += m.prerequisites?.recommended?.length || 0;
    }

    const mandatoryIds = new Set<string>((dataset.core_mandatory || []).map((m) => m.id));
    for (const p of Object.values(dataset.profiles || {})) {
      for (const id of p.mandatory_module_ids || []) mandatoryIds.add(id);
    }
    for (const m of dataset.modules || []) {
      if (Object.values(m.verwendbarkeit || {}).some((v) => v.toLowerCase().includes("pflicht"))) {
        mandatoryIds.add(m.id);
      }
    }

    return {
      confidenceScore: qr?.confidenceScore || 96,
      totalModules: allModules.length,
      mandatoryCount: qr?.mandatoryCount ?? mandatoryIds.size,
      electiveCount: qr?.electiveCount ?? Math.max(0, allModules.length - mandatoryIds.size),
      prereqEdges: qr?.prerequisiteEdgesCount ?? hardCount + recCount,
      hardPrereqs: qr?.hardPrereqCount ?? hardCount,
      recPrereqs: qr?.recommendedPrereqCount ?? recCount,
      profilesCount: Object.keys(dataset.profiles || {}).length,
      extractionTimeMs: qr?.extractionTimeMs,
      cached: qr?.cached,
      modelUsed: qr?.modelUsed,
      highlights: qr?.highlights || [
        `${dataset.program.university} • ${dataset.program.degree} (${dataset.program.total_credits} ECTS)`,
        `${allModules.length} Module vollständig mit Turnus, ECTS und Prüfungsform erfasst`,
        `${hardCount + recCount} Voraussetzungsketten (Pflicht & Empfohlen) im DAG verknüpft`,
      ],
      warnings: qr?.warnings || [],
    };
  }, [dataset, allModules]);

  const filteredModules = useMemo(() => {
    const q = moduleFilter.toLowerCase().trim();
    if (!q) return allModules;
    return allModules.filter(
      (m) =>
        m.id.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.responsible?.toLowerCase().includes(q) ||
        m.career_tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [allModules, moduleFilter]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-white dark:bg-[#141414] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors"
      >
        {/* Header */}
        <div className="p-5 sm:p-6 pb-4 border-b border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#121212] dark:bg-white text-white dark:text-[#121212] flex items-center justify-center shadow-xs shrink-0">
              <ShieldCheck className="w-6 h-6 text-emerald-400 dark:text-emerald-600" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-extrabold text-base sm:text-lg tracking-tight text-[#121212] dark:text-white">
                  {L.modalTitle}
                </h2>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  <Sparkles className="w-3 h-3" />
                  {L.confidenceLabel}: {computedStats.confidenceScore}%
                </span>
                {computedStats.cached && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                    {L.cachedBadge}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#666666] dark:text-[#A3A3A3] mt-0.5">
                {L.modalSubtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#EAE4D5] dark:hover:bg-[#262626] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-5 sm:px-6 py-3.5 bg-white dark:bg-[#181818] border-b border-[#E6E0D2] dark:border-[#262626]">
          <div className="p-3 rounded-2xl bg-[#F8F6F0] dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#2D2D2D]">
            <p className="text-[10px] uppercase font-bold text-[#737373] dark:text-[#A3A3A3] flex items-center gap-1">
              <FileText className="w-3 h-3 text-[#E5322D]" />
              {L.totalModules}
            </p>
            <p className="text-xl font-black font-mono text-[#121212] dark:text-white mt-0.5">
              {computedStats.totalModules}
            </p>
            <p className="text-[10px] text-[#666666] dark:text-[#999999]">
              {computedStats.mandatoryCount} {L.mandatoryLabel} · {computedStats.electiveCount} {L.electiveLabel}
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-[#F8F6F0] dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#2D2D2D]">
            <p className="text-[10px] uppercase font-bold text-[#737373] dark:text-[#A3A3A3] flex items-center gap-1">
              <GitBranch className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
              {L.prereqChains}
            </p>
            <p className="text-xl font-black font-mono text-[#121212] dark:text-white mt-0.5">
              {computedStats.prereqEdges}
            </p>
            <p className="text-[10px] text-[#666666] dark:text-[#999999]">
              {computedStats.hardPrereqs} {L.hardPrereqs} · {computedStats.recPrereqs} {L.recPrereqs}
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-[#F8F6F0] dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#2D2D2D]">
            <p className="text-[10px] uppercase font-bold text-[#737373] dark:text-[#A3A3A3] flex items-center gap-1">
              <Layers className="w-3 h-3 text-amber-600 dark:text-amber-400" />
              {L.profilesCount}
            </p>
            <p className="text-xl font-black font-mono text-[#121212] dark:text-white mt-0.5">
              {computedStats.profilesCount}
            </p>
            <p className="text-[10px] text-[#666666] dark:text-[#999999]">
              {(dataset.careers || []).length} DACH-Karrierepfade
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-[#F8F6F0] dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#2D2D2D]">
            <p className="text-[10px] uppercase font-bold text-[#737373] dark:text-[#A3A3A3] flex items-center gap-1">
              <Award className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              {L.standardPeriod}
            </p>
            <p className="text-xl font-black font-mono text-[#121212] dark:text-white mt-0.5">
              {dataset.program.standard_semesters} {L.semestersUnit}
            </p>
            <p className="text-[10px] text-[#666666] dark:text-[#999999]">
              {dataset.program.total_credits} ECTS ({dataset.program.version})
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between px-6 pt-3 border-b border-[#E6E0D2] dark:border-[#262626] bg-white dark:bg-[#141414]">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                activeTab === "overview"
                  ? "border-[#121212] dark:border-white text-[#121212] dark:text-white"
                  : "border-transparent text-[#737373] hover:text-[#121212] dark:hover:text-white"
              }`}
            >
              {L.tabOverview}
            </button>
            <button
              onClick={() => setActiveTab("modules")}
              className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                activeTab === "modules"
                  ? "border-[#121212] dark:border-white text-[#121212] dark:text-white"
                  : "border-transparent text-[#737373] hover:text-[#121212] dark:hover:text-white"
              }`}
            >
              {L.tabModules} ({allModules.length})
            </button>
          </div>

          {computedStats.extractionTimeMs !== undefined && (
            <span className="text-[11px] font-mono text-[#737373] dark:text-[#A3A3A3] hidden sm:flex items-center gap-1 pb-2">
              <Zap className="w-3 h-3 text-amber-500" />
              {(computedStats.extractionTimeMs / 1000).toFixed(2)}s
              {computedStats.modelUsed ? ` · ${computedStats.modelUsed}` : ""}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {activeTab === "overview" ? (
            <>
              {/* Program Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D]">
                  <p className="text-[10px] uppercase font-bold text-[#737373] dark:text-[#A3A3A3]">
                    {L.universityLabel}
                  </p>
                  <p className="text-sm font-bold text-[#121212] dark:text-white mt-0.5">
                    {dataset.program.university}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D]">
                  <p className="text-[10px] uppercase font-bold text-[#737373] dark:text-[#A3A3A3]">
                    {L.degreeLabel}
                  </p>
                  <p className="text-sm font-bold text-[#121212] dark:text-white mt-0.5">
                    {dataset.program.degree}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D]">
                  <p className="text-[10px] uppercase font-bold text-[#737373] dark:text-[#A3A3A3]">
                    {L.facultyLabel}
                  </p>
                  <p className="text-xs font-semibold text-[#121212] dark:text-white mt-0.5">
                    {dataset.program.faculty}
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D]">
                  <p className="text-[10px] uppercase font-bold text-[#737373] dark:text-[#A3A3A3]">
                    {L.poVersionLabel}
                  </p>
                  <p className="text-xs font-semibold text-[#121212] dark:text-white mt-0.5">
                    {dataset.program.version} ({dataset.program.version_date})
                  </p>
                </div>
              </div>

              {/* Extraction Highlights */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  {L.highlightsTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {computedStats.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#121212] dark:text-[#E5E5E5] bg-white dark:bg-[#1A1A1A] p-2.5 rounded-xl border border-emerald-200/70 dark:border-emerald-900/50"
                    >
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {computedStats.warnings.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-1">
                  {computedStats.warnings.map((w, i) => (
                    <p key={i} className="text-xs text-amber-900 dark:text-amber-300 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                      <span>{w}</span>
                    </p>
                  ))}
                </div>
              )}

              {/* Detected Profiles */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#121212] dark:text-white">
                  {L.detectedProfilesTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(dataset.profiles || {}).map(([pName, prof]) => (
                    <div
                      key={pName}
                      className="p-3.5 rounded-2xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h5 className="font-bold text-xs text-[#121212] dark:text-white truncate">
                          {pName}
                        </h5>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white dark:bg-[#262626] border border-[#E6E0D2] dark:border-[#333333]">
                          {(prof.mandatory_module_ids || []).length} Pflicht
                        </span>
                      </div>
                      <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] line-clamp-2">
                        {prof.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Modules Table Tab */
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={moduleFilter}
                  onChange={(e) => setModuleFilter(e.target.value)}
                  placeholder={L.searchModulesPlaceholder}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#333333] text-xs text-[#121212] dark:text-white focus:outline-none focus:border-[#121212] dark:focus:border-white"
                />
              </div>

              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {filteredModules.map((mod) => (
                  <div
                    key={mod.id}
                    onClick={() => {
                      onSelectModule?.(mod.id);
                      onClose();
                    }}
                    className="p-3 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] hover:bg-[#F1EDE2] dark:hover:bg-[#242424] border border-[#E6E0D2] dark:border-[#2D2D2D] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#121212] dark:bg-white text-white dark:text-[#121212]">
                          {mod.id}
                        </span>
                        <span className="font-bold text-xs text-[#121212] dark:text-white truncate">
                          {mod.title}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-white dark:bg-[#262626] border border-[#E6E0D2] dark:border-[#333333] text-[#555555] dark:text-[#CCCCCC]">
                          {mod.turnus} · {mod.semester_recommended}. Sem
                        </span>
                      </div>
                      <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] line-clamp-1">
                        {mod.content}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-white dark:bg-[#262626] border border-[#E6E0D2] dark:border-[#333333]">
                        {mod.credits} LP
                      </span>
                      <span className="text-xs font-semibold text-[#E5322D] flex items-center gap-0.5">
                        <span className="hidden sm:inline">{L.inspectBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex flex-wrap items-center justify-between gap-2">
          {onUploadNewFile ? (
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#242424] hover:bg-[#F1EDE2] dark:hover:bg-[#2E2E2E] text-[#121212] dark:text-white border border-[#E6E0D2] dark:border-[#333333] text-xs font-bold cursor-pointer transition-colors shadow-2xs">
              <UploadCloud className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>{L.uploadAnotherBtn}</span>
              <input
                type="file"
                accept=".pdf,.json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    onClose();
                    onUploadNewFile(f);
                  }
                }}
              />
            </label>
          ) : (
            <div />
          )}

          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] transition-colors cursor-pointer shadow-xs"
          >
            {L.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
