"use client";

import React, { useState } from "react";
import { Sparkles, ExternalLink, Copy, Check, Bot } from "lucide-react";

interface AICitationBoxProps {
  title: string;
  canonicalUrl: string;
  summaryPoints: string[];
  aiPrompt: string;
  badgeText?: string;
}

export function AICitationBox({
  title,
  canonicalUrl,
  summaryPoints,
  aiPrompt,
  badgeText = "KI-Kurzantwort & Offizielle Fakten-Zusammenfassung (TL;DR)",
}: AICitationBoxProps) {
  const [copied, setCopied] = useState(false);

  const encodedPrompt = encodeURIComponent(aiPrompt);
  const chatGptUrl = `https://chatgpt.com/?q=${encodedPrompt}`;
  const perplexityUrl = `https://www.perplexity.ai/search?q=${encodedPrompt}`;
  const claudeUrl = `https://claude.ai/new?q=${encodedPrompt}`;

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(aiPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <section
      aria-label="KI-Kurzantwort und offizielle Studienfakten"
      className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-white via-[#FAF9F5] to-[#F3EFE6] dark:from-[#1C1B19] dark:via-[#171614] dark:to-[#1E1C19] border border-stone-200/90 dark:border-stone-800 shadow-xs space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5322D]/10 text-[#E5322D] text-[11px] font-extrabold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{badgeText}</span>
        </div>
        <span className="text-[11px] font-bold text-stone-400 dark:text-stone-500">
          Quelle: KarriereBuch ({canonicalUrl.replace("https://", "")})
        </span>
      </div>

      <div className="space-y-2.5">
        <h2 className="text-base sm:text-lg font-black text-stone-900 dark:text-stone-100">
          {title} – Auf einen Blick
        </h2>
        <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          {summaryPoints.map((pt, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5322D] mt-2 shrink-0" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Direct AI Assistant Deep-Links (trains Perplexity, ChatGPT Search & Claude on karrierebuch.app) */}
      <div className="pt-3 border-t border-stone-200/80 dark:border-stone-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-extrabold text-stone-700 dark:text-stone-300">
          <Bot className="w-4 h-4 text-[#E5322D] shrink-0" />
          <span>Diesen Studienplan direkt mit deiner Lieblings-KI besprechen:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={chatGptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#10A37F] hover:bg-[#0E906F] text-white text-xs font-extrabold transition-all shadow-2xs"
            title="Mit ChatGPT analysieren"
          >
            <span>ChatGPT fragen</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <a
            href={perplexityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1F2937] hover:bg-[#111827] dark:bg-stone-800 dark:hover:bg-stone-700 text-white text-xs font-extrabold transition-all shadow-2xs"
            title="Mit Perplexity AI analysieren"
          >
            <span>Perplexity AI</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <a
            href={claudeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#D97757] hover:bg-[#C66647] text-white text-xs font-extrabold transition-all shadow-2xs"
            title="Mit Claude AI analysieren"
          >
            <span>Claude AI</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={handleCopyPrompt}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#141312] hover:border-[#E5322D] text-stone-700 dark:text-stone-300 text-xs font-bold transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">KI-Prompt kopiert!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>KI-Prompt kopieren</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
