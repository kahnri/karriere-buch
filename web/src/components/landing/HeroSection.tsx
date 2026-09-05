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
    <section className="relative pt-16 pb-20 px-4 lg:px-8 border-b border-[#E6E0D2] bg-[#F8F6F0] font-sans">
      <div className="max-w-4xl mx-auto text-center space-y-7">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E6E0D2] text-[#444444] text-xs font-medium shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#121212]" />
          <span>{t.hero.badge}</span>
        </div>

        {/* Main Slogan */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] leading-tight">
          {t.hero.slogan.includes("–") ? (
            <>
              <span>{t.hero.slogan.split("–")[0].trim()}</span>
              <br className="hidden sm:inline" />
              <span className="text-[#444444] font-medium"> – {t.hero.slogan.split("–")[1].trim()}</span>
            </>
          ) : t.hero.slogan.includes(";") ? (
            <>
              <span>{t.hero.slogan.split(";")[0].trim()}</span>
              <br className="hidden sm:inline" />
              <span className="text-[#444444] font-medium">; {t.hero.slogan.split(";")[1].trim()}</span>
            </>
          ) : (
            <span>{t.hero.slogan}</span>
          )}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#555555] max-w-2xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>

        {/* Trust Points */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#555555] pt-1">
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-[#121212]" />
            <span>{t.hero.trustBologna}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#121212]" />
            <span>{t.hero.trustPrereqs}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#121212]" />
            <span>{t.hero.trustAudit}</span>
          </div>
        </div>

        {/* Degree Coverage Badges */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E6E0D2] text-[11px] font-semibold text-[#121212] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#121212]" />
            Bachelor • B.Sc. / B.Eng. / B.A. (180 / 210 ECTS)
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#E6E0D2] text-[11px] font-semibold text-[#121212] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#121212]" />
            Master • M.Sc. / M.Eng. / M.A. (90 / 120 ECTS)
          </span>
        </div>

        {/* Native Beige/White Dropzone */}
        <div className="pt-4 max-w-xl mx-auto">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`rounded-2xl p-8 border transition-all cursor-pointer text-center bg-white shadow-xs ${
              isDragOver
                ? "border-[#121212] bg-[#F1EDE2]"
                : "border-[#E6E0D2] hover:border-[#D5CCBA]"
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

            <div className="mx-auto w-12 h-12 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] flex items-center justify-center text-[#121212] mb-3">
              <UploadCloud className="w-6 h-6" />
            </div>

            <h3 className="font-semibold text-sm text-[#121212] mb-1">
              {t.hero.dropzoneTitle}
            </h3>
            <p className="text-xs text-[#666666] mb-4">{t.hero.dropzoneSubtitle}</p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="px-4 py-2 rounded-lg bg-[#F8F6F0] hover:bg-[#F1EDE2] text-[#121212] text-xs font-medium border border-[#E6E0D2] transition-colors"
            >
              {t.hero.dropzoneBtn}
            </button>

            <p className="text-[11px] text-[#737373] mt-3">{t.hero.dropzoneNote}</p>
          </div>

          {/* Quick Demo CTA Button */}
          <div className="mt-4">
            <button
              onClick={onTryDemo}
              className="w-full flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#121212] hover:bg-[#262626] text-white text-xs font-medium transition-all shadow-sm active:scale-[0.99] group"
            >
              <FileText className="w-4 h-4 text-white/80" />
              <span>{t.hero.tryDemoBtn}</span>
              <ArrowRight className="w-3.5 h-3.5 text-white/80 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <p className="text-[11px] text-[#737373] mt-1.5">{t.hero.demoNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
