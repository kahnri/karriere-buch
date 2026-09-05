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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-white border border-[#E6E0D2] rounded-2xl shadow-xl overflow-hidden text-[#121212]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E0D2] bg-[#F8F6F0]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#121212] flex items-center justify-center text-white">
              {isImpressum ? (
                <Scale className="w-4 h-4 text-white" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-white" />
              )}
            </div>
            <div>
              <h2 className="text-base font-bold text-[#121212]">
                {isImpressum ? legal.impressumTitle : legal.datenschutzTitle}
              </h2>
              <p className="text-[11px] text-[#737373]">
                {isImpressum ? legal.impressumSubtitle : legal.datenschutzSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#737373] hover:text-[#121212] hover:bg-[#F1EDE2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-[#444444] leading-relaxed font-sans">
          {isImpressum ? (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[#F8F6F0] border border-[#E6E0D2] space-y-1">
                <h4 className="font-bold text-[#121212] text-sm">{legal.impressumContent.angaben}</h4>
                <p className="text-[#262626] font-medium">{legal.impressumContent.name}</p>
                <p className="text-[#666666]">{legal.impressumContent.address}</p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-[#121212] uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.contact}
                </h4>
                <p>{legal.impressumContent.email}</p>
                <p className="flex items-center gap-1.5">
                  <a
                    href="https://kaganbagdemir.de"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#121212] font-semibold underline underline-offset-4 hover:text-[#555555] flex items-center gap-1"
                  >
                    <span>kaganbagdemir.de</span>
                    <ExternalLink className="w-3 h-3 text-[#737373]" />
                  </a>
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-[#121212] uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.verantwortlich}
                </h4>
                <p className="text-[#666666]">{legal.impressumContent.verantwortlichText}</p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E6E0D2]">
                <h4 className="font-bold text-[#121212] uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.haftungInhalt}
                </h4>
                <p className="text-[#666666]">{legal.impressumContent.haftungInhaltText}</p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E6E0D2]">
                <h4 className="font-bold text-[#121212] uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.haftungLinks}
                </h4>
                <p className="text-[#666666]">{legal.impressumContent.haftungLinksText}</p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#E6E0D2]">
                <h4 className="font-bold text-[#121212] uppercase tracking-wider text-[11px]">
                  {legal.impressumContent.urheberrecht}
                </h4>
                <p className="text-[#666666]">{legal.impressumContent.urheberrechtText}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h4 className="font-bold text-[#121212] text-sm">{legal.datenschutzContent.sec1Title}</h4>
                <p className="text-[#444444]">{legal.datenschutzContent.sec1Text}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#E6E0D2]">
                <h4 className="font-bold text-[#121212] text-sm">{legal.datenschutzContent.sec2Title}</h4>
                <p className="text-[#444444]">{legal.datenschutzContent.sec2Text}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#E6E0D2]">
                <h4 className="font-bold text-[#121212] text-sm">{legal.datenschutzContent.sec3Title}</h4>
                <p className="text-[#444444]">{legal.datenschutzContent.sec3Text}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#E6E0D2]">
                <h4 className="font-bold text-[#121212] text-sm">{legal.datenschutzContent.sec4Title}</h4>
                <p className="text-[#444444]">{legal.datenschutzContent.sec4Text}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-[#E6E0D2]">
                <h4 className="font-bold text-[#121212] text-sm">{legal.datenschutzContent.sec5Title}</h4>
                <p className="text-[#444444]">{legal.datenschutzContent.sec5Text}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#E6E0D2] bg-[#F8F6F0] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-[#121212] hover:bg-[#262626] text-white transition-colors shadow-xs"
          >
            {legal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
