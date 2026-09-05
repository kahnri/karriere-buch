"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  FileText,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Clock,
  Compass,
  BookOpen,
  Award,
  Layers,
} from "lucide-react";
import { Translations } from "@/locales";

interface AnalysisLoadingModalProps {
  fileName?: string;
  t: Translations;
  progress?: number;
  statusText?: string;
  errorMessage?: string | null;
  onCancel?: () => void;
  onUseDemoFallback?: () => void;
}

const TIP_ICONS = [BookOpen, Award, GitBranch, Sparkles, Compass];

export function AnalysisLoadingModal({
  fileName,
  t,
  progress = 50,
  statusText,
  errorMessage,
  onCancel,
  onUseDemoFallback,
}: AnalysisLoadingModalProps) {
  // Live elapsed time counter
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  const tips = t.analysisModal?.tips || [];
  const tipsLength = tips.length || 1;

  useEffect(() => {
    if (errorMessage) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [errorMessage]);

  // Rotate tips every 5 seconds
  useEffect(() => {
    if (errorMessage) return;
    const tipTimer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % tipsLength);
    }, 5000);
    return () => clearInterval(tipTimer);
  }, [errorMessage, tipsLength]);

  const estimatedRemaining = Math.max(0, 32 - elapsedSeconds);
  const activeTip = tips[tipIndex % tipsLength] || {
    title: "Bologna & ECTS",
    text: "",
  };
  const TipIcon = TIP_ICONS[tipIndex % TIP_ICONS.length] || BookOpen;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      <div className="w-full max-w-lg p-6 rounded-3xl bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] shadow-2xl space-y-5 text-center text-[#121212] dark:text-[#F5F5F5] relative overflow-hidden transition-colors">
        {/* Subtle decorative background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber-200/30 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-emerald-200/30 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Icon */}
        <div className="relative mx-auto w-14 h-14">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm transition-all duration-300 ${
              errorMessage
                ? "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800"
                : "bg-[#121212] dark:bg-white text-white dark:text-[#121212]"
            }`}
          >
            {errorMessage ? (
              <AlertTriangle className="w-7 h-7 text-red-600 dark:text-red-400" />
            ) : (
              <Sparkles className="w-7 h-7 text-amber-400 dark:text-amber-500 animate-pulse" />
            )}
          </div>
          {!errorMessage && (
            <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500 border-2 border-white dark:border-[#161616]" />
            </span>
          )}
        </div>

        {/* Title & File Badge */}
        <div className="space-y-1.5">
          <h3 className="text-lg font-bold tracking-tight text-[#121212] dark:text-white">
            {errorMessage ? t.analysisModal.titleError : t.analysisModal.titleAnalyzing}
          </h3>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F1EDE2] dark:bg-[#262626] border border-[#E6E0D2] dark:border-[#333333] text-[11px] font-mono text-[#555555] dark:text-[#CCCCCC] max-w-xs truncate mx-auto">
            <FileText className="w-3.5 h-3.5 text-[#121212] dark:text-white shrink-0" />
            <span className="truncate">{fileName || "Modulhandbuch.pdf"}</span>
          </div>
        </div>

        {/* Error State */}
        {errorMessage ? (
          <div className="space-y-4 pt-1">
            <div className="p-4 rounded-2xl bg-red-50/80 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-left space-y-1.5">
              <p className="text-xs font-bold text-red-900 dark:text-red-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                <span>{t.analysisModal.geminiErrorPrefix}</span>
              </p>
              <p className="text-xs text-red-700 dark:text-red-300 leading-relaxed break-words pl-5">{errorMessage}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
              {onCancel && (
                <button
                  onClick={onCancel}
                  className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E6E0D2] dark:border-[#333333] hover:bg-[#F1EDE2] dark:hover:bg-[#262626] text-xs font-semibold text-[#121212] dark:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.analysisModal.retryBtn}</span>
                </button>
              )}
              {onUseDemoFallback && (
                <button
                  onClick={onUseDemoFallback}
                  className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#121212] dark:bg-white hover:bg-[#333333] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <span>{t.analysisModal.useSampleBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Normal Animated Progress State */
          <div className="space-y-4 pt-1">
            {/* Live Timers Banner */}
            <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#F8F6F0] dark:bg-[#1F1F1F] border border-[#E6E0D2] dark:border-[#333333] text-[11px] font-mono text-[#555555] dark:text-[#A3A3A3]">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#121212] dark:text-white" />
                <span>{t.analysisModal.elapsed} <strong className="text-[#121212] dark:text-white">{elapsedSeconds}s</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                {estimatedRemaining > 0 ? (
                  <span>{t.analysisModal.remaining} <strong className="text-amber-700 dark:text-amber-400 font-bold">~{estimatedRemaining}s</strong></span>
                ) : (
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    {t.analysisModal.finalChecks}
                  </span>
                )}
              </div>
            </div>

            {/* Glowing Progress Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-2.5 rounded-full bg-[#F1EDE2] dark:bg-[#262626] overflow-hidden p-0.5 border border-[#E6E0D2]/60 dark:border-[#333333]">
                <div
                  className="h-full bg-gradient-to-r from-[#121212] via-[#2A2A2A] to-amber-600 dark:from-white dark:via-amber-400 dark:to-amber-500 transition-all duration-500 ease-out rounded-full shadow-xs"
                  style={{ width: `${Math.min(100, Math.max(8, progress))}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-[#737373] dark:text-[#A3A3A3] px-0.5">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {t.analysisModal.engineLabel}
                </span>
                <span className="font-bold text-[#121212] dark:text-white">{progress}%</span>
              </div>
            </div>

            {/* Current Phase Message */}
            {statusText && (
              <div className="p-2.5 rounded-xl bg-[#FFFDF7] dark:bg-[#201A12] border border-amber-200/80 dark:border-amber-700/60 text-xs font-medium text-[#121212] dark:text-[#F5F5F5] flex items-center justify-center gap-2 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping shrink-0" />
                <span className="truncate">{statusText}</span>
              </div>
            )}

            {/* 4-Stage Visual Checklist */}
            <div className="grid grid-cols-2 gap-2 text-left text-xs">
              {/* Stage 1 */}
              <div
                className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
                  progress >= 25
                    ? "bg-[#F8F6F0] dark:bg-[#1F1F1F] border-[#E6E0D2] dark:border-[#333333] text-[#121212] dark:text-white"
                    : "bg-white dark:bg-[#161616] border-[#F1EDE2] dark:border-[#262626] text-[#999999] dark:text-[#666666]"
                }`}
              >
                {progress >= 30 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <FileText className="w-4 h-4 text-[#121212] dark:text-white shrink-0 animate-pulse" />
                )}
                <span className="text-[11px] font-medium truncate">{t.analysisModal.stage1}</span>
              </div>

              {/* Stage 2 */}
              <div
                className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
                  progress >= 48
                    ? "bg-[#F8F6F0] dark:bg-[#1F1F1F] border-[#E6E0D2] dark:border-[#333333] text-[#121212] dark:text-white"
                    : "bg-white dark:bg-[#161616] border-[#F1EDE2] dark:border-[#262626] text-[#999999] dark:text-[#666666]"
                }`}
              >
                {progress >= 55 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : progress >= 25 ? (
                  <Layers className="w-4 h-4 text-[#121212] dark:text-white shrink-0 animate-pulse" />
                ) : (
                  <Layers className="w-4 h-4 text-[#CCCCCC] dark:text-[#555555] shrink-0" />
                )}
                <span className="text-[11px] font-medium truncate">{t.analysisModal.stage2}</span>
              </div>

              {/* Stage 3 */}
              <div
                className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
                  progress >= 72
                    ? "bg-[#F8F6F0] dark:bg-[#1F1F1F] border-[#E6E0D2] dark:border-[#333333] text-[#121212] dark:text-white"
                    : "bg-white dark:bg-[#161616] border-[#F1EDE2] dark:border-[#262626] text-[#999999] dark:text-[#666666]"
                }`}
              >
                {progress >= 80 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : progress >= 48 ? (
                  <GitBranch className="w-4 h-4 text-[#121212] dark:text-white shrink-0 animate-pulse" />
                ) : (
                  <GitBranch className="w-4 h-4 text-[#CCCCCC] dark:text-[#555555] shrink-0" />
                )}
                <span className="text-[11px] font-medium truncate">{t.analysisModal.stage3}</span>
              </div>

              {/* Stage 4 */}
              <div
                className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
                  progress >= 90
                    ? "bg-[#F8F6F0] dark:bg-[#1F1F1F] border-[#E6E0D2] dark:border-[#333333] text-[#121212] dark:text-white"
                    : "bg-white dark:bg-[#161616] border-[#F1EDE2] dark:border-[#262626] text-[#999999] dark:text-[#666666]"
                }`}
              >
                {progress >= 98 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : progress >= 72 ? (
                  <Sparkles className="w-4 h-4 text-[#121212] dark:text-white shrink-0 animate-pulse" />
                ) : (
                  <Sparkles className="w-4 h-4 text-[#CCCCCC] dark:text-[#555555] shrink-0" />
                )}
                <span className="text-[11px] font-medium truncate">{t.analysisModal.stage4}</span>
              </div>
            </div>

            {/* Rotating Academic Insights Card ("Biliyor muydunuz?") */}
            <div className="p-3 rounded-2xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] text-left transition-all duration-300">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#737373] dark:text-[#A3A3A3] uppercase tracking-wider mb-1">
                <TipIcon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>{activeTip.title}</span>
              </div>
              <p className="text-[11px] text-[#444444] dark:text-[#CCCCCC] leading-relaxed transition-opacity duration-300">
                {activeTip.text}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

