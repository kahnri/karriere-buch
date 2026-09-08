"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, CheckCircle, ShieldCheck, Zap, FileText } from "lucide-react";
import { Translations } from "@/locales";

interface HeroSectionProps {
  t: Translations;
  onUploadFile: (file: File | string) => void;
  onTryDemo: () => void;
}

export function HeroSection({ t, onUploadFile, onTryDemo }: HeroSectionProps) {
  const [isDragOver, setIsDragOver] = useState(false);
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
      className="relative pt-16 sm:pt-24 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-[#E5E7EB] dark:border-[#262A33] bg-[#F4F5F8] dark:bg-[#0F1115] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden min-h-[520px] flex items-center justify-center"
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
        <div className="absolute inset-4 sm:inset-8 z-30 rounded-3xl border-3 border-dashed border-[#E5322D] bg-white/90 dark:bg-[#16181D]/90 backdrop-blur-xs flex flex-col items-center justify-center text-[#E5322D] pointer-events-none transition-all shadow-2xl">
          <UploadCloud className="w-16 h-16 sm:w-20 sm:h-20 mb-3 animate-bounce" />
          <span className="text-xl sm:text-3xl font-black tracking-tight">{t.hero.dropzoneNote}</span>
        </div>
      )}

      <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10">
        {/* Main Headline (Bold, Confident, iLovePDF Style) */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#18181B] dark:text-white leading-tight">
          {t.hero.slogan}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-[#47474F] dark:text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed font-normal">
          {t.hero.subtitle}
        </p>

        {/* Hero CTA Block */}
        <div className="pt-2 sm:pt-4 space-y-4">
          <div className="flex items-center justify-center">
            {/* Giant Red Action Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-lg sm:text-2xl px-10 sm:px-16 py-4 sm:py-5 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-[0.98] inline-flex items-center justify-center cursor-pointer"
            >
              <span>{t.hero.dropzoneBtn}</span>
            </button>
          </div>

          {/* Subtext and Clickable Sample PDF Link */}
          <div className="space-y-2">
            <p className="text-xs sm:text-sm text-[#71717A] dark:text-[#9CA3AF] font-medium">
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

        {/* Minimalist Trust Points (Clean, Non-bloated) */}
        <div className="pt-6 sm:pt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-[#71717A] dark:text-[#9CA3AF]">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#E5322D]" />
            <span className="font-medium">{t.hero.trustBologna}</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#E5322D]" />
            <span className="font-medium">{t.hero.trustPrereqs}</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#E5322D]" />
            <span className="font-medium">{t.hero.trustAudit}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
