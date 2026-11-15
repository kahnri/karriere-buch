"use client";

import React, { useState } from "react";
import {
  X,
  FileText,
  Calendar,
  Table,
  FileCode,
  Download,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Layers,
} from "lucide-react";
import { PlannedModule, ValidationStatus, CareerTarget } from "@/types/curriculum";
import { Translations } from "@/locales";
import {
  exportPlanToPdf,
  exportPlanToICal,
  exportExamScheduleToICal,
  exportPlanToCSV,
  exportPlanToJSON,
} from "@/utils/exportPlan";

interface ExportPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: PlannedModule[];
  validation: ValidationStatus;
  career: CareerTarget | null;
  profileName: string;
  startTurnus: "WiSe" | "SoSe";
  t?: Translations;
  locale?: string;
}

export function ExportPlanModal({
  isOpen,
  onClose,
  plan,
  validation,
  career,
  profileName,
  startTurnus,
  t,
  locale = "de",
}: ExportPlanModalProps) {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  if (!isOpen) return null;

  const exportOpts = {
    plan,
    validation,
    career,
    profileName,
    startTurnus,
    locale,
  };

  const semKeys = Object.keys(validation.creditsBySemester || {})
    .map(Number)
    .filter((n) => !isNaN(n));
  const maxSem = Math.max(3, ...semKeys, ...plan.map((p) => p.semester));

  const triggerFeedback = (formatName: string) => {
    setDownloadSuccess(formatName);
    setTimeout(() => {
      setDownloadSuccess(null);
    }, 4000);
  };

  const handlePdfDownload = () => {
    setIsGeneratingPdf(true);
    setTimeout(() => {
      try {
        exportPlanToPdf(exportOpts);
        triggerFeedback("PDF");
      } catch (err) {
        console.error("PDF generation error:", err);
      } finally {
        setIsGeneratingPdf(false);
      }
    }, 150);
  };

  const handleICalDownload = () => {
    exportPlanToICal(exportOpts);
    triggerFeedback("iCal (.ics)");
  };

  const handleExamICalDownload = () => {
    exportExamScheduleToICal(exportOpts);
    triggerFeedback("Klausuren-Countdown (.ics)");
  };

  const handleCSVDownload = () => {
    exportPlanToCSV(exportOpts);
    triggerFeedback("Excel / CSV");
  };

  const handleJSONDownload = () => {
    exportPlanToJSON(exportOpts);
    triggerFeedback("JSON");
  };

  const labels = {
    title: t?.exportModal?.title || "Studienverlaufsplan exportieren",
    subtitle:
      t?.exportModal?.subtitle ||
      "Wählen Sie Ihr bevorzugtes Format zum Drucken, für Kalender-Apps oder Tabellenkalkulation.",
    program: t?.exportModal?.program || "Studiengang:",
    careerGoal: t?.exportModal?.careerGoal || "Karriereziel:",
    startSemester: t?.exportModal?.startSemester || "Studienbeginn:",
    totalCredits: t?.exportModal?.totalCredits || "Gesamt-ECTS:",
    semestersCount: t?.exportModal?.semestersCount || "Semesteranzahl:",

    pdfTitle: t?.exportModal?.pdfTitle || "Offizieller Studienverlaufsplan (PDF)",
    pdfDesc:
      t?.exportModal?.pdfDesc ||
      "Druckfertiges A4-Dokument mit tabellarischer Semesteraufstellung, Modulcodes, ECTS-Quoten und Bologna-Konformitätsnachweis.",
    pdfBtn: t?.exportModal?.pdfBtn || "PDF herunterladen",

    icalTitle: t?.exportModal?.icalTitle || "Kalender-Export (iCal / .ics)",
    icalDesc:
      t?.exportModal?.icalDesc ||
      "Importieren Sie alle Semesterveranstaltungen und Vorlesungszeiträume mit einem Klick in Apple Calendar, Google Calendar oder Outlook.",
    icalBtn: t?.exportModal?.icalBtn || "Kalenderdatei (.ics) herunterladen",

    csvTitle: t?.exportModal?.csvTitle || "Tabellenkalkulation (Excel / CSV)",
    csvDesc:
      t?.exportModal?.csvDesc ||
      "Strukturierte CSV-Tabelle (UTF-8) für eigene Auswertungen, Notenschnitt-Berechnungen oder Modultracking in Excel.",
    csvBtn: t?.exportModal?.csvBtn || "CSV-Datei herunterladen",

    jsonTitle: t?.exportModal?.jsonTitle || "Rohdaten-Sicherung (JSON)",
    jsonDesc:
      t?.exportModal?.jsonDesc ||
      "Vollständiges maschinenlesbares Datenabbild Ihres Studienverlaufsplans zur späteren Wiederherstellung.",
    jsonBtn: t?.exportModal?.jsonBtn || "JSON herunterladen",

    close: t?.exportModal?.close || "Schließen",
    downloadSuccessPrefix: t?.exportModal?.downloadSuccessPrefix || "Erfolgreich heruntergeladen:",
    recommendedBadge: t?.exportModal?.recommendedBadge || "EMPFOHLEN",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Header */}
        <div className="p-6 border-b border-[#E6E0D2] dark:border-[#262626] flex items-start justify-between bg-[#F8F6F0] dark:bg-[#1A1A1A] transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#121212] dark:bg-white flex items-center justify-center text-white dark:text-[#121212] shadow-xs shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-base sm:text-lg font-bold text-[#121212] dark:text-white tracking-tight">
                {labels.title}
              </h3>
              <p className="text-xs text-[#666666] dark:text-[#A3A3A3] max-w-md">{labels.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-[#EAE4D5] dark:hover:bg-[#2A2A2A] text-[#737373] dark:text-[#A3A3A3] transition-colors cursor-pointer"
            aria-label={labels.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Plan Meta Summary Card */}
          <div className="p-4 rounded-2xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2E2E2E] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E0D2] dark:border-[#2A2A2A] pb-2.5">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#121212] dark:text-white shrink-0" />
                <span className="font-bold text-xs text-[#121212] dark:text-white truncate max-w-xs">
                  {profileName}
                </span>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  validation.isValid
                    ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
                    : "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800"
                }`}
              >
                {validation.isValid ? "✓ 100% Prüfungsordnung" : "⚠ In Bearbeitung"} ({validation.totalCredits} ECTS)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-[10px] text-[#737373] dark:text-[#888888] block">{labels.careerGoal}</span>
                <span className="font-semibold text-[11px] text-[#121212] dark:text-[#F5F5F5] truncate block">
                  {career ? career.title : "Allgemein"}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-[#737373] dark:text-[#888888] block">{labels.startSemester}</span>
                <span className="font-semibold text-[11px] text-[#121212] dark:text-[#F5F5F5]">
                  {startTurnus === "WiSe" ? "Wintersemester" : "Sommersemester"}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-[#737373] dark:text-[#888888] block">{labels.semestersCount}</span>
                <span className="font-semibold text-[11px] text-[#121212] dark:text-[#F5F5F5]">
                  {maxSem} Semester ({plan.length} Module)
                </span>
              </div>
            </div>
          </div>

          {/* Success Feedback Alert */}
          {downloadSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-900 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in slide-in-from-top-1 duration-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                {labels.downloadSuccessPrefix} <strong>{downloadSuccess}</strong>
              </span>
            </div>
          )}

          {/* 4 Format Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Option 1: PDF */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#1B1B1B] border-2 border-[#121212] dark:border-white relative flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-all">
              <div className="absolute -top-2.5 right-4 px-2 py-0.5 rounded-full bg-[#121212] dark:bg-white text-white dark:text-[#121212] text-[9px] font-bold uppercase tracking-wider">
                {labels.recommendedBadge}
              </div>

              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-amber-700 dark:text-amber-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#121212] dark:text-white">{labels.pdfTitle}</h4>
                  <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] mt-1 leading-relaxed">
                    {labels.pdfDesc}
                  </p>
                </div>
              </div>

              <button
                onClick={handlePdfDownload}
                disabled={isGeneratingPdf}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2D2D2D] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isGeneratingPdf ? "Wird generiert..." : labels.pdfBtn}</span>
              </button>
            </div>

            {/* Option 2: iCalendar */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#181818] border border-[#E6E0D2] dark:border-[#2D2D2D] flex flex-col justify-between space-y-4 shadow-xs hover:border-[#D5CCBA] dark:hover:border-[#3E3E3E] transition-all">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 flex items-center justify-center text-blue-700 dark:text-blue-400">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#121212] dark:text-white">{labels.icalTitle}</h4>
                  <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] mt-1 leading-relaxed">
                    {labels.icalDesc}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleICalDownload}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F8F6F0] dark:bg-[#242424] hover:bg-[#F1EDE2] dark:hover:bg-[#2E2E2E] text-[#121212] dark:text-white border border-[#E6E0D2] dark:border-[#333333] text-xs font-bold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{labels.icalBtn}</span>
                </button>
                <button
                  onClick={handleExamICalDownload}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-[#E5322D] dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Klausurenphasen- &amp; Lern-Countdown (.ics)</span>
                </button>
              </div>
            </div>

            {/* Option 3: CSV / Excel */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#181818] border border-[#E6E0D2] dark:border-[#2D2D2D] flex flex-col justify-between space-y-4 shadow-xs hover:border-[#D5CCBA] dark:hover:border-[#3E3E3E] transition-all">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
                  <Table className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#121212] dark:text-white">{labels.csvTitle}</h4>
                  <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] mt-1 leading-relaxed">
                    {labels.csvDesc}
                  </p>
                </div>
              </div>

              <button
                onClick={handleCSVDownload}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F8F6F0] dark:bg-[#242424] hover:bg-[#F1EDE2] dark:hover:bg-[#2E2E2E] text-[#121212] dark:text-white border border-[#E6E0D2] dark:border-[#333333] text-xs font-bold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{labels.csvBtn}</span>
              </button>
            </div>

            {/* Option 4: JSON Backup */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#181818] border border-[#E6E0D2] dark:border-[#2D2D2D] flex flex-col justify-between space-y-4 shadow-xs hover:border-[#D5CCBA] dark:hover:border-[#3E3E3E] transition-all">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60 flex items-center justify-center text-purple-700 dark:text-purple-400">
                  <FileCode className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#121212] dark:text-white">{labels.jsonTitle}</h4>
                  <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] mt-1 leading-relaxed">
                    {labels.jsonDesc}
                  </p>
                </div>
              </div>

              <button
                onClick={handleJSONDownload}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F8F6F0] dark:bg-[#242424] hover:bg-[#F1EDE2] dark:hover:bg-[#2E2E2E] text-[#121212] dark:text-white border border-[#E6E0D2] dark:border-[#333333] text-xs font-bold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{labels.jsonBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold rounded-xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] transition-colors cursor-pointer"
          >
            {labels.close}
          </button>
        </div>
      </div>
    </div>
  );
}
