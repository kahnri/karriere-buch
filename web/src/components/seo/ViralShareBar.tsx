"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  Send,
  Share2,
  Users,
} from "lucide-react";

export interface ViralShareBarProps {
  title?: string;
  shareText?: string;
  url?: string;
  contextLabel?: string;
  compact?: boolean;
}

const DEFAULT_SHARE_TEXT =
  "Schau dir diesen kostenlosen interaktiven Studienverlaufsplan & ECTS-Rechner auf KarriereBuch an:";

export function ViralShareBar({
  title = "KarriereBuch Studienplaner",
  shareText = DEFAULT_SHARE_TEXT,
  url,
  contextLabel,
  compact = false,
}: ViralShareBarProps) {
  const [resolvedUrl, setResolvedUrl] = useState<string>(
    url || "https://karrierebuch.app"
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (url) {
      setResolvedUrl(url);
    } else if (typeof window !== "undefined" && window.location?.href) {
      setResolvedUrl(window.location.href);
    }
  }, [url]);

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${shareText} ${resolvedUrl}`
  )}`;
  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(
    resolvedUrl
  )}&text=${encodeURIComponent(shareText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be restricted in non-secure contexts; ignore safely.
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text: shareText,
          url: resolvedUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back cleanly to copy.
      }
    }
    await handleCopy();
  };

  const actionButtons = (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/12 hover:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 border border-emerald-500/30 font-bold text-xs transition-colors"
      >
        <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
        <span>In WhatsApp-Gruppe teilen</span>
      </a>

      <a
        href={telegramHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#1E1D1B] hover:border-stone-300 dark:hover:border-stone-700 text-stone-700 dark:text-stone-200 border border-stone-200/90 dark:border-stone-800 font-semibold text-xs transition-colors"
      >
        <Send className="w-3.5 h-3.5 text-stone-500 shrink-0" />
        <span>Telegram</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#1E1D1B] hover:border-stone-300 dark:hover:border-stone-700 text-stone-700 dark:text-stone-200 border border-stone-200/90 dark:border-stone-800 font-semibold text-xs transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">
              Link kopiert!
            </span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-stone-500 shrink-0" />
            <span>Link kopieren</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        aria-label="Teilen"
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100/80 dark:bg-stone-800/80 hover:bg-stone-200/80 dark:hover:bg-stone-700/80 text-stone-700 dark:text-stone-200 font-semibold text-xs transition-colors cursor-pointer"
      >
        <Share2 className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden sm:inline">Teilen</span>
      </button>
    </div>
  );

  if (compact) {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/80 dark:bg-[#1A1917]/90 border border-stone-200/80 dark:border-stone-800">
        <div className="flex items-center gap-2 text-xs font-semibold text-stone-600 dark:text-stone-300">
          <Users className="w-4 h-4 text-[#E5322D] shrink-0" />
          <span>
            Hilfreich für deine{" "}
            <strong className="font-bold text-stone-900 dark:text-stone-100">
              Ersti-Gruppe oder Fachschaft
            </strong>
            ? Direkt mit Kommilitonen teilen:
          </span>
        </div>
        {actionButtons}
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#141312] border border-stone-200/80 dark:border-stone-800 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <Users className="w-3.5 h-3.5" />
          <span>FÜR ERSTI-GRUPPEN &amp; FACHSCHAFT</span>
          {contextLabel && (
            <span className="text-stone-400 dark:text-stone-500 font-mono">
              · {contextLabel}
            </span>
          )}
        </div>
        <p className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-stone-100">
          Hilf Kommilitonen, GOP-, STEOP- &amp; WiSe/SoSe-Turnus-Fallen zu vermeiden.
        </p>
        <p className="text-[11px] text-stone-500 dark:text-stone-400">
          100 % kostenlos, werbefrei und ohne Registrierung — einfach Direktlink in die Gruppen-Bio oder den Semesterchat posten.
        </p>
      </div>
      <div className="shrink-0">{actionButtons}</div>
    </div>
  );
}
