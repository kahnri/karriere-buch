"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { UploadCloud, CheckCircle, ShieldCheck, Zap, FileText, ArrowRight, Sparkles, BookOpen, AlertCircle } from "lucide-react";
import { Translations } from "@/locales";

interface HeroSectionProps {
  t: Translations;
  onUploadFile: (file: File | string) => void;
  onTryDemo: () => void;
}

export function HeroSection({ t, onUploadFile, onTryDemo }: HeroSectionProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [activePreviewStep, setActivePreviewStep] = useState<number>(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      onUploadFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      onUploadFile(file);
    }
  };

  return (
    <section
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="relative pt-12 sm:pt-20 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden"
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.json"
        className="hidden"
      />

      {/* Drag & Drop Visual Overlay */}
      {isDragOver && (
        <div className="fixed inset-4 sm:inset-8 z-50 rounded-3xl border-3 border-dashed border-[#E5322D] bg-white/95 dark:bg-[#1A1918]/95 backdrop-blur-md flex flex-col items-center justify-center text-[#E5322D] pointer-events-none transition-all shadow-2xl">
          <UploadCloud className="w-16 h-16 sm:w-20 sm:h-20 mb-3 animate-bounce" />
          <span className="text-xl sm:text-3xl font-black tracking-tight">{t.hero.dropzoneNote}</span>
        </div>
      )}

      <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10">
        {/* Main Headline (Authentic, Confident, Human) */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#1C1917] dark:text-white leading-[1.12]">
          {t.hero.slogan}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] max-w-2xl mx-auto leading-relaxed font-normal">
          {t.hero.subtitle}
        </p>

        {/* Tactile Interactive Dropzone Card */}
        <div className="pt-2 sm:pt-4 max-w-2xl mx-auto">
          <div
            onClick={() => fileInputRef.current?.click()}
            className={`rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#1A1918] border-2 border-dashed transition-all cursor-pointer shadow-lg hover:shadow-xl group ${
              isDragOver
                ? "border-[#E5322D] bg-rose-50/40 dark:bg-rose-950/20 scale-[1.01]"
                : "border-stone-300 dark:border-stone-700 hover:border-[#E5322D]/70 dark:hover:border-[#E5322D]/70"
            }`}
          >
            <div className="flex flex-col items-center space-y-4">
              {/* Giant Red Action Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="w-full sm:w-auto bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-base sm:text-xl px-8 sm:px-12 py-4 sm:py-4.5 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] inline-flex items-center justify-center gap-3 cursor-pointer"
              >
                <UploadCloud className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-y-0.5 transition-transform" />
                <span>{t.hero.dropzoneBtn}</span>
              </button>

              <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium">
                {t.hero.dropzoneNote}
              </p>

              {/* Instant Demo Presets (For visitors without a PDF at hand) */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full pt-3 border-t border-stone-200/80 dark:border-stone-800 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs"
              >
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 dark:text-stone-500 shrink-0">
                  Kein PDF zur Hand?
                </span>
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={onTryDemo}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-[#E5322D] dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/60 font-bold text-xs transition-all cursor-pointer group/demo"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{t.hero.tryDemoBtn}</span>
                    <span className="group-hover/demo:translate-x-0.5 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Trust Points (Pills with subtle stone borders) */}
        <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 text-xs text-stone-600 dark:text-stone-400">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <CheckCircle className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-semibold">{t.hero.trustBologna}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-semibold">{t.hero.trustPrereqs}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <Zap className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-semibold">{t.hero.trustAudit}</span>
          </div>
        </div>

        {/* Real-Life Product Proof Card ("Vorher vs. Nachher") */}
        <div className="pt-8 sm:pt-12 text-left">
          <div className="rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-xl overflow-hidden transition-all">
            {/* Card Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-[#201E1C] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80 inline-block" />
                <span className="ml-2 text-xs font-mono font-medium text-stone-500 dark:text-stone-400">
                  {t.hero.previewHeading || "Vorher vs. Nachher"}
                </span>
              </div>
              <div className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-stone-200/60 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                Klicke rechts auf ein Modul zum Vergleichen
              </div>
            </div>

            {/* Split Comparison View */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-200 dark:divide-stone-800">
              {/* Left: The Bureaucratic University PDF (Synchronized with selected node) */}
              <div className="p-5 sm:p-6 space-y-3 bg-stone-50/30 dark:bg-[#161514] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-stone-500 dark:text-stone-400">
                    <span className="flex items-center gap-1.5 font-bold text-stone-700 dark:text-stone-300">
                      <BookOpen className="w-3.5 h-3.5 text-stone-400" />
                      {t.hero.previewPdfTitle}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-stone-200/70 dark:bg-stone-800 text-[11px] font-bold">
                      {activePreviewStep === 1
                        ? "Seite 42 / 148"
                        : activePreviewStep === 2
                        ? "Seite 84 / 148"
                        : "Seite 119 / 148"}
                    </span>
                  </div>

                  {activePreviewStep === 1 && (
                    <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800/80 bg-white dark:bg-[#1E1C1A] font-mono text-[11px] leading-relaxed text-stone-700 dark:text-stone-300 space-y-2 transition-all">
                      <div className="text-stone-400 text-[10px] pb-1 border-b border-stone-100 dark:border-stone-800 flex justify-between">
                        <span>MODUL-ID: M-INF-101</span>
                        <span>PO 2024 / B.Sc.</span>
                      </div>
                      <p className="font-bold text-stone-900 dark:text-white">
                        Höhere Mathematik I (Lineare Algebra & Analysis I)
                      </p>
                      <p className="text-[10px] text-stone-600 dark:text-stone-400">
                        8 ECTS • Turnus: Nur im Wintersemester (WiSe) • Pflichtmodul
                      </p>
                      <div className="p-2 rounded bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-[10px] text-stone-700 dark:text-stone-300">
                        <strong>Verwendbarkeit gem. §6:</strong> Basismodul für Höhere Mathematik II sowie alle quantitativen Vertiefungsmodule.
                      </div>
                    </div>
                  )}

                  {activePreviewStep === 2 && (
                    <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800/80 bg-white dark:bg-[#1E1C1A] font-mono text-[11px] leading-relaxed text-stone-700 dark:text-stone-300 space-y-2 transition-all">
                      <div className="text-stone-400 text-[10px] pb-1 border-b border-stone-100 dark:border-stone-800 flex justify-between">
                        <span>MODUL-ID: M-INF-204</span>
                        <span>PO 2024 / B.Sc.</span>
                      </div>
                      <p className="font-bold text-stone-900 dark:text-white">
                        Höhere Mathematik II (Differentialgleichungen & Vektoranalysis)
                      </p>
                      <p className="text-[10px] text-stone-600 dark:text-stone-400">
                        8 ECTS • Turnus: Nur im Sommersemester (SoSe)
                      </p>
                      <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-[10px] text-amber-800 dark:text-amber-300 flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          <strong>Zulassungsvoraussetzung gem. §8 Abs. 2:</strong> Bestehen der Modulprüfung &quot;Höhere Mathematik I&quot;.
                        </span>
                      </div>
                    </div>
                  )}

                  {activePreviewStep === 3 && (
                    <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800/80 bg-white dark:bg-[#1E1C1A] font-mono text-[11px] leading-relaxed text-stone-700 dark:text-stone-300 space-y-2 transition-all">
                      <div className="text-stone-400 text-[10px] pb-1 border-b border-stone-100 dark:border-stone-800 flex justify-between">
                        <span>MODUL-ID: M-PRO-312</span>
                        <span>PO 2024 / Wahlpflicht</span>
                      </div>
                      <p className="font-bold text-stone-900 dark:text-white">
                        Maschinelles Lernen in der Produktion (Industrial AI)
                      </p>
                      <p className="text-[10px] text-stone-600 dark:text-stone-400">
                        6 ECTS • Turnus: WiSe • Schwerpunkt: IT in Produktion & Logistik
                      </p>
                      <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-[10px] text-amber-800 dark:text-amber-300 flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          <strong>Voraussetzung gem. §11:</strong> Erfolgreicher Abschluss von &quot;Höhere Mathematik II&quot; (M-INF-204).
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-[11px] text-stone-500 dark:text-stone-400 pt-2">
                  Statt 148 Seiten nach Paragraphen zu durchsuchen, erkennt KarriereBuch jede Regel automatisch.
                </p>
              </div>

              {/* Right: What KarriereBuch Turns It Into (Interactive Graph Preview) */}
              <div className="p-5 sm:p-6 space-y-3 bg-white dark:bg-[#1A1918]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#E5322D]" />
                    {t.hero.previewAppTitle}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {t.hero.previewAppBadge}
                  </span>
                </div>

                {/* Interactive Node Pills */}
                <div className="space-y-1.5 pt-1">
                  <div
                    onClick={() => setActivePreviewStep(1)}
                    className={`p-2.5 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      activePreviewStep === 1
                        ? "border-[#E5322D] bg-rose-50/50 dark:bg-rose-950/20 shadow-2xs"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-[#161514]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                      <div>
                        <p className="font-bold text-stone-900 dark:text-white">1. Höhere Mathematik I</p>
                        <p className="text-[10px] text-stone-500">8 ECTS • 1. Sem (WiSe) • Bestanden (1,7)</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Erfüllt</span>
                  </div>

                  <div className="flex justify-center">
                    <span className="text-[10px] font-mono text-stone-400">↓ schaltet frei</span>
                  </div>

                  <div
                    onClick={() => setActivePreviewStep(2)}
                    className={`p-2.5 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      activePreviewStep === 2
                        ? "border-[#E5322D] bg-rose-50/50 dark:bg-rose-950/20 shadow-2xs"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-[#161514]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-[#E5322D] text-white flex items-center justify-center text-[10px] font-bold">2</span>
                      <div>
                        <p className="font-bold text-stone-900 dark:text-white">2. Höhere Mathematik II</p>
                        <p className="text-[10px] text-stone-500">8 ECTS • 2. Sem (Nur SoSe)</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300">
                      Keine Wartezeit
                    </span>
                  </div>

                  <div className="flex justify-center">
                    <span className="text-[10px] font-mono text-stone-400">↓ schaltet frei</span>
                  </div>

                  <div
                    onClick={() => setActivePreviewStep(3)}
                    className={`p-2.5 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      activePreviewStep === 3
                        ? "border-[#E5322D] bg-rose-50/50 dark:bg-rose-950/20 shadow-2xs"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-[#161514]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold">3</span>
                      <div>
                        <p className="font-bold text-stone-900 dark:text-white">3. Maschinelles Lernen in der Produktion</p>
                        <p className="text-[10px] text-stone-500">6 ECTS • 3. Sem (WiSe) • ✨ KI-Karrierepfad</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300">
                      Top-Match
                    </span>
                  </div>
                </div>

                {/* Direct Action into Live Workspace */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onTryDemo}
                    className="w-full py-2.5 px-3 rounded-xl bg-stone-100 dark:bg-[#22201E] hover:bg-[#E5322D] hover:text-white dark:hover:bg-[#E5322D] text-stone-800 dark:text-stone-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer group/btn"
                  >
                    <span>Kompletten Studienplan interaktiv öffnen</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E5322D] group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Key Numbers Bar inside Proof Card */}
            <div className="px-5 sm:px-7 py-3.5 border-t border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-[#201E1C] grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="font-mono text-xs sm:text-sm font-black text-[#1C1917] dark:text-white">&lt; 15 Sek.</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">von 150+ Seiten PDF zum Graphen</p>
              </div>
              <div className="border-x border-stone-200 dark:border-stone-800 px-2">
                <p className="font-mono text-xs sm:text-sm font-black text-emerald-600 dark:text-emerald-400">0 Wartesemester</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">durch Turnus- &amp; §-Radar</p>
              </div>
              <div>
                <p className="font-mono text-xs sm:text-sm font-black text-[#E5322D]">Ø Note + LP</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400">Live-Tracking im Studienplan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Supported German Universities Strip */}
        <div className="pt-6 sm:pt-8 space-y-3">
          <p className="text-[11px] font-mono uppercase tracking-widest text-stone-400 dark:text-stone-500">
            Kompatibel mit Prüfungsordnungen &amp; Modulhandbüchern deutscher Hochschulen
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 text-xs font-mono">
            {[
              "TU Dortmund",
              "RWTH Aachen",
              "TU München",
              "KIT Karlsruhe",
              "TU Berlin",
              "Uni Stuttgart",
              "TU Darmstadt",
              "RUB Bochum",
            ].map((uni) => (
              <button
                key={uni}
                type="button"
                onClick={onTryDemo}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200/90 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-[#E5322D] hover:text-[#E5322D] transition-colors cursor-pointer shadow-2xs"
              >
                {uni}
              </button>
            ))}
            <Link
              href="/hochschulen"
              className="px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-[#E5322D] font-bold hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
            >
              Alle Hochschulen →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

