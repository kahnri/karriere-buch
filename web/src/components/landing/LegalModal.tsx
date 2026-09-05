"use client";

import React from "react";
import { X, ShieldCheck, Scale, ExternalLink } from "lucide-react";
import { Translations } from "@/locales";

interface LegalModalProps {
  type: "impressum" | "datenschutz" | null;
  onClose: () => void;
  t: Translations;
}

export function LegalModal({ type, onClose, t }: LegalModalProps) {
  if (!type) return null;

  const isImpressum = type === "impressum";
  const { legal } = t;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-2xl shadow-xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] transition-colors">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#121212] dark:bg-white flex items-center justify-center text-white dark:text-[#121212]">
              {isImpressum ? (
                <Scale className="w-4 h-4 text-white dark:text-[#121212]" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-white dark:text-[#121212]" />
              )}
            </div>
            <div>
              <h2 className="text-base font-bold text-[#121212] dark:text-white">
                {isImpressum ? legal.impressumTitle : legal.datenschutzTitle}
              </h2>
              <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                {isImpressum ? legal.impressumSubtitle : legal.datenschutzSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-[#444444] dark:text-[#CCCCCC] leading-relaxed font-sans">
          {isImpressum ? (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[#F8F6F0] dark:bg-[#1C1C1C] border border-[#E6E0D2] dark:border-[#2D2D2D] space-y-1">
                <h4 className="font-bold text-[#121212] dark:text-white text-sm">{legal.impressumContent.angaben}</h4>
                <p className="text-[#262626] dark:text-[#E5E5E5] font-medium">{legal.impressumContent.name}</p>
                <p className="text-[#666666] dark:text-[#A3A3A3]">{legal.impressumContent.address}</p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-[#121212] dark:text-white uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.contact}
                </h4>
                <p>{legal.impressumContent.email}</p>
                <p className="flex items-center gap-1.5">
                  <a
                    href="https://kaganbagdemir.de"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#121212] dark:text-white font-semibold underline underline-offset-4 hover:text-[#555555] dark:hover:text-[#CCCCCC] flex items-center gap-1"
                  >
                    <span>kaganbagdemir.de</span>
                    <ExternalLink className="w-3 h-3 text-[#737373] dark:text-[#A3A3A3]" />
                  </a>
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-[#121212] dark:text-white uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.verantwortlich}
                </h4>
                <p className="text-[#666666] dark:text-[#A3A3A3]">{legal.impressumContent.verantwortlichText}</p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E6E0D2] dark:border-[#2D2D2D]">
                <h4 className="font-bold text-[#121212] dark:text-white uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.haftungInhalt}
                </h4>
                <p className="text-[#666666] dark:text-[#A3A3A3]">{legal.impressumContent.haftungInhaltText}</p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E6E0D2] dark:border-[#2D2D2D]">
                <h4 className="font-bold text-[#121212] dark:text-white uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.haftungLinks}
                </h4>
                <p className="text-[#666666] dark:text-[#A3A3A3]">{legal.impressumContent.haftungLinksText}</p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E6E0D2] dark:border-[#2D2D2D]">
                <h4 className="font-bold text-[#121212] dark:text-white uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.urheberrecht}
                </h4>
                <p className="text-[#666666] dark:text-[#A3A3A3]">{legal.impressumContent.urheberrechtText}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#121212] dark:text-white text-sm">{legal.datenschutzContent.sec1Title}</h4>
                <p className="text-[#444444] dark:text-[#CCCCCC]">{legal.datenschutzContent.sec1Text}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#E6E0D2] dark:border-[#2D2D2D]">
                <h4 className="font-bold text-[#121212] dark:text-white text-sm">{legal.datenschutzContent.sec2Title}</h4>
                <p className="text-[#444444] dark:text-[#CCCCCC]">{legal.datenschutzContent.sec2Text}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#E6E0D2] dark:border-[#2D2D2D]">
                <h4 className="font-bold text-[#121212] dark:text-white text-sm">{legal.datenschutzContent.sec3Title}</h4>
                <p className="text-[#444444] dark:text-[#CCCCCC]">{legal.datenschutzContent.sec3Text}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#E6E0D2] dark:border-[#2D2D2D]">
                <h4 className="font-bold text-[#121212] dark:text-white text-sm">{legal.datenschutzContent.sec4Title}</h4>
                <p className="text-[#444444] dark:text-[#CCCCCC]">{legal.datenschutzContent.sec4Text}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#E6E0D2] dark:border-[#2D2D2D]">
                <h4 className="font-bold text-[#121212] dark:text-white text-sm">{legal.datenschutzContent.sec5Title}</h4>
                <p className="text-[#444444] dark:text-[#CCCCCC]">{legal.datenschutzContent.sec5Text}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex justify-end transition-colors">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-[#121212] dark:bg-white hover:bg-[#262626] dark:hover:bg-[#E5E5E5] text-white dark:text-[#121212] transition-colors shadow-xs cursor-pointer"
          >
            {legal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
