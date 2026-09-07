"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, CheckCircle, ShieldCheck, Zap, ArrowRight, FileText } from "lucide-react";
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
    <section className="relative pt-10 sm:pt-16 pb-14 sm:pb-20 px-3 sm:px-4 lg:px-8 border-b border-[#E6E0D2] dark:border-[#262626] bg-[#F8F6F0] dark:bg-[#0F0F0F] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-7">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-[#1A1A1A] border border-[#E6E0D2] dark:border-[#333333] text-[#444444] dark:text-[#CCCCCC] text-xs font-medium shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#121212] dark:bg-white" />
          <span>{t.hero.badge}</span>
        </div>

        {/* Main Slogan */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] dark:text-white leading-tight">
          {t.hero.slogan.includes("–") ? (
            <>
              <span>{t.hero.slogan.split("–")[0].trim()}</span>
              <br className="hidden sm:inline" />
              <span className="text-[#444444] dark:text-[#A3A3A3] font-medium"> – {t.hero.slogan.split("–")[1].trim()}</span>
            </>
          ) : t.hero.slogan.includes(";") ? (
            <>
              <span>{t.hero.slogan.split(";")[0].trim()}</span>
              <br className="hidden sm:inline" />
              <span className="text-[#444444] dark:text-[#A3A3A3] font-medium">; {t.hero.slogan.split(";")[1].trim()}</span>
            </>
          ) : (
            <span>{t.hero.slogan}</span>
          )}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#555555] dark:text-[#A3A3A3] max-w-2xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>

        {/* Trust Points */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#555555] dark:text-[#A3A3A3] pt-1">
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5]" />
            <span>{t.hero.trustBologna}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5]" />
            <span>{t.hero.trustPrereqs}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#121212] dark:text-[#E5E5E5]" />
            <span>{t.hero.trustAudit}</span>
          </div>
        </div>

        {/* Degree Coverage Badges */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#1A1A1A] border border-[#E6E0D2] dark:border-[#333333] text-[11px] font-semibold text-[#121212] dark:text-white shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#121212] dark:bg-white" />
            Bachelor • B.Sc. / B.Eng. / B.A. (180 / 210 ECTS)
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#1A1A1A] border border-[#E6E0D2] dark:border-[#333333] text-[11px] font-semibold text-[#121212] dark:text-white shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#121212] dark:bg-white" />
            Master • M.Sc. / M.Eng. / M.A. (90 / 120 ECTS)
          </span>
        </div>

        {/* Native Beige/White Dropzone */}
        <div className="pt-4 max-w-xl mx-auto">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`rounded-2xl p-5 sm:p-8 border transition-all cursor-pointer text-center bg-white dark:bg-[#161616] shadow-xs ${
              isDragOver
                ? "border-[#121212] dark:border-white bg-[#F1EDE2] dark:bg-[#222222]"
                : "border-[#E6E0D2] dark:border-[#2D2D2D] hover:border-[#D5CCBA] dark:hover:border-[#555555]"
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf"
              className="hidden"
            />

            <div className="mx-auto w-12 h-12 rounded-xl bg-[#F8F6F0] dark:bg-[#222222] border border-[#E6E0D2] dark:border-[#333333] flex items-center justify-center text-[#121212] dark:text-white mb-3">
              <UploadCloud className="w-6 h-6" />
            </div>

            <h3 className="font-semibold text-sm text-[#121212] dark:text-white mb-1">
              {t.hero.dropzoneTitle}
            </h3>
            <p className="text-xs text-[#666666] dark:text-[#A3A3A3] mb-4">{t.hero.dropzoneSubtitle}</p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="px-4 py-2 rounded-lg bg-[#F8F6F0] dark:bg-[#222222] hover:bg-[#F1EDE2] dark:hover:bg-[#2C2C2C] text-[#121212] dark:text-white text-xs font-medium border border-[#E6E0D2] dark:border-[#333333] transition-colors cursor-pointer"
            >
              {t.hero.dropzoneBtn}
            </button>

            <p className="text-[11px] text-[#737373] dark:text-[#777777] mt-3">{t.hero.dropzoneNote}</p>
          </div>

          {/* Quick Demo CTA Button */}
          <div className="mt-4">
            <button
              onClick={onTryDemo}
              className="w-full flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#262626] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-medium transition-all shadow-sm active:scale-[0.99] group cursor-pointer"
            >
              <FileText className="w-4 h-4 text-white/80 dark:text-[#121212]/80" />
              <span>{t.hero.tryDemoBtn}</span>
              <ArrowRight className="w-3.5 h-3.5 text-white/80 dark:text-[#121212]/80 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <p className="text-[11px] text-[#737373] dark:text-[#777777] mt-1.5">{t.hero.demoNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
