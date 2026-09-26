"use client";

import React, { useRef, useState } from "react";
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
        accept=".pdf"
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
        {/* Human / Student Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 dark:bg-[#201E1C] text-stone-700 dark:text-stone-300 border border-stone-200/90 dark:border-stone-800 text-xs font-medium tracking-tight shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{t.hero.badge}</span>
        </div>

        {/* Main Headline (Authentic, Confident, Human) */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#1C1917] dark:text-white leading-[1.12]">
          {t.hero.slogan}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] max-w-2xl mx-auto leading-relaxed font-normal">
          {t.hero.subtitle}
        </p>

        {/* Hero CTA Block */}
        <div className="pt-2 sm:pt-4 space-y-4">
          <div className="flex items-center justify-center">
            {/* Giant Red Action Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-lg sm:text-xl px-10 sm:px-14 py-4 sm:py-5 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-[0.98] inline-flex items-center justify-center gap-3 cursor-pointer group"
            >
              <UploadCloud className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-y-0.5 transition-transform" />
              <span>{t.hero.dropzoneBtn}</span>
            </button>
          </div>

          {/* Subtext and Clickable Sample PDF Link */}
          <div className="space-y-2">
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium">
              {t.hero.dropzoneNote}
            </p>

            <div>
              <button
                type="button"
                onClick={onTryDemo}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#E5322D] hover:text-[#D42A25] font-semibold underline underline-offset-4 transition-colors cursor-pointer group"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{t.hero.tryDemoBtn}</span>
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Minimalist Trust Points (Pills with subtle stone borders) */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs text-stone-600 dark:text-stone-400">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <CheckCircle className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-medium">{t.hero.trustBologna}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-medium">{t.hero.trustPrereqs}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-2xs">
            <Zap className="w-3.5 h-3.5 text-[#E5322D]" />
            <span className="font-medium">{t.hero.trustAudit}</span>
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
                100% automatische Erkennung
              </div>
            </div>

            {/* Split Comparison View */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-200 dark:divide-stone-800">
              {/* Left: The Bureaucratic University PDF */}
              <div className="p-5 sm:p-6 space-y-3 bg-stone-50/30 dark:bg-[#161514]">
                <div className="flex items-center justify-between text-xs font-mono text-stone-500 dark:text-stone-400">
                  <span className="flex items-center gap-1.5 font-bold text-stone-700 dark:text-stone-300">
                    <BookOpen className="w-3.5 h-3.5 text-stone-400" />
                    {t.hero.previewPdfTitle}
                  </span>
                  <span>Seite 84 / 148</span>
                </div>

                <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800/80 bg-white dark:bg-[#1E1C1A] font-mono text-[11px] leading-relaxed text-stone-700 dark:text-stone-300 space-y-2">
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
                <div className="space-y-2 pt-1">
                  <div
                    onClick={() => setActivePreviewStep(1)}
                    className={`p-3 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      activePreviewStep === 1
                        ? "border-[#E5322D] bg-rose-50/50 dark:bg-rose-950/20 shadow-2xs"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-[#161514]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                      <div>
                        <p className="font-bold text-stone-900 dark:text-white">1. Höhere Mathematik I</p>
                        <p className="text-[10px] text-stone-500">8 ECTS • WiSe • Bestanden</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Voraussetzung erfüllt</span>
                  </div>

                  <div className="flex justify-center">
                    <span className="text-xs font-mono text-stone-400">↓ schaltet frei</span>
                  </div>

                  <div
                    onClick={() => setActivePreviewStep(2)}
                    className={`p-3 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between ${
                      activePreviewStep === 2
                        ? "border-[#E5322D] bg-rose-50/50 dark:bg-rose-950/20 shadow-2xs"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-[#161514]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-[#E5322D] text-white flex items-center justify-center text-[10px] font-bold">2</span>
                      <div>
                        <p className="font-bold text-stone-900 dark:text-white">2. Höhere Mathematik II</p>
                        <p className="text-[10px] text-stone-500">8 ECTS • Nur SoSe • Ideal für 2. Semester</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300">
                      Keine Wartezeit
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

