"use client";

import React from "react";
import { Quote, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { Translations } from "@/locales";

interface FounderStorySectionProps {
  t: Translations;
}

export function FounderStorySection({ t }: FounderStorySectionProps) {
  const story = t.founderStory || {
    badge: "Hinter den Kulissen",
    title: "„Im 4. Semester habe ich fast ein ganzes Jahr verloren — wegen einer Fußnote.“",
    quote: "Wir kennen die Frustration: Du schlägst dich durch 140 Seiten bürokratisches Amtsdeutsch, übersiehst eine winzige Voraussetzungsklausel in der Prüfungsordnung und stellst bei der Prüfungsanmeldung fest, dass du ein Fach erst nächstes Jahr belegen darfst. Ich habe KarriereBuch entwickelt, damit Studierende ihre Zeit mit Lernen verbringen – statt mit bürokratischem Kleingedrucktem.",
    author: "Kağan Bağdemir",
    authorRole: "Entwickler & Informatiker, Dortmund",
  };

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF9F5] dark:bg-[#121211] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl bg-white dark:bg-[#181816] border border-stone-200/80 dark:border-stone-800 p-7 sm:p-10 shadow-xs space-y-6">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800/80">
            <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 uppercase tracking-wider">
              {story.badge}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 font-mono">
              <MapPin className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Dortmund &amp; Berlin</span>
            </div>
          </div>

          {/* Quote */}
          <div className="space-y-3">
            <Quote className="w-7 h-7 text-[#E5322D]/25 rotate-180" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C1917] dark:text-stone-100 tracking-tight leading-snug">
              {story.title}
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              {story.quote}
            </p>
          </div>

          {/* Author */}
          <div className="pt-5 border-t border-stone-100 dark:border-stone-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200/80 dark:border-stone-700 flex items-center justify-center text-[#E5322D] font-bold font-mono text-sm">
                KB
              </div>
              <div>
                <p className="text-sm font-bold text-[#1C1917] dark:text-stone-100">
                  {story.author}
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-stone-400" />
                  <span>{story.authorRole}</span>
                </p>
              </div>
            </div>

            <a
              href="https://kaganbagdemir.de"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:text-[#E5322D] transition-colors group"
            >
              <span>kaganbagdemir.de</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
