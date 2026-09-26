"use client";

import React from "react";
import Image from "next/image";
import { Quote, ExternalLink, GraduationCap, MapPin, Heart } from "lucide-react";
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
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-stone-200 dark:border-stone-800 bg-stone-100/50 dark:bg-[#100F0E] font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 p-8 sm:p-12 shadow-sm relative overflow-hidden space-y-8">
          {/* Subtle Warm Accent Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-stone-100 dark:border-stone-800/80">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[11px] font-mono font-medium">
              <Heart className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>{story.badge}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 font-mono">
              <MapPin className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Dortmund & Berlin</span>
            </div>
          </div>

          {/* Emotional Quote Headline */}
          <div className="space-y-4">
            <Quote className="w-10 h-10 text-[#E5322D]/30 rotate-180" />
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-white tracking-tight leading-snug">
              {story.title}
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed font-normal">
              {story.quote}
            </p>
          </div>

          {/* Founder Bio Card */}
          <div className="pt-6 border-t border-stone-100 dark:border-stone-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center justify-center text-[#E5322D] shadow-2xs font-bold font-mono text-base">
                KB
              </div>
              <div>
                <p className="text-sm font-bold text-[#1C1917] dark:text-white">
                  {story.author}
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#E5322D]" />
                  <span>{story.authorRole}</span>
                </p>
              </div>
            </div>

            <a
              href="https://kaganbagdemir.de"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-[#E5322D] dark:hover:text-[#E5322D] transition-colors group cursor-pointer"
            >
              <span>kaganbagdemir.de besuchen</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
