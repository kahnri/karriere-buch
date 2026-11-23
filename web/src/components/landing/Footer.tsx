"use client";

import React from "react";
import Link from "next/link";
import { Translations } from "@/locales";

interface FooterProps {
  t: Translations;
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
}

export function Footer({ t, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#FAF9F6] dark:bg-[#10100F] border-t border-stone-200 dark:border-stone-800 px-4 sm:px-6 py-12 text-xs text-stone-500 dark:text-stone-400 font-sans">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 space-y-2.5">
            <Link
              href="/"
              className="text-sm font-semibold tracking-tight text-[#141413] dark:text-[#F2F1ED] inline-block"
            >
              Karriere<span className="text-[#D92D20]">Buch</span>
            </Link>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed max-w-xs">
              Karriere-Navigation für das KI-Zeitalter — Aufgaben-Röntgen, 90-Tage-Pläne und DACH-Gehaltsbenchmarks.
            </p>
            <div className="pt-1 flex items-center gap-4 text-xs">
              <Link
                href="/about"
                className="text-stone-600 dark:text-stone-300 hover:text-[#141413] dark:hover:text-white transition-colors"
              >
                {t.nav.about}
              </Link>
              <a
                href="https://kaganbagdemir.de"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-600 dark:text-stone-300 hover:text-[#141413] dark:hover:text-white transition-colors"
              >
                kaganbagdemir.de ↗
              </a>
            </div>
          </div>

          {/* Hub */}
          <div className="col-span-1 md:col-span-3 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Karriere-Hub
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/#check" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  Aufgaben-Check
                </Link>
              </li>
              <li>
                <Link href="/hub" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  90-Tage-Hub
                </Link>
              </li>
              <li>
                <Link href="/berufe" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  16 Berufe-Reports 2026
                </Link>
              </li>
              <li>
                <Link href="/gehaltsrechner" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  IG Metall &amp; DACH Gehalt
                </Link>
              </li>
            </ul>
          </div>

          {/* Studium */}
          <div className="col-span-1 md:col-span-3 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Studium &amp; Rechner
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/studiengaenge" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  700 Studiengänge
                </Link>
              </li>
              <li>
                <Link href="/hochschulen" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  125 Hochschulen
                </Link>
              </li>
              <li>
                <Link href="/bafoeg-check" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  BAföG &amp; 20h Check
                </Link>
              </li>
              <li>
                <Link href="/notenumrechner" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  Bayerische Formel
                </Link>
              </li>
              <li>
                <Link href="/vorlagen" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  Prüfungsamt-Vorlagen
                </Link>
              </li>
            </ul>
          </div>

          {/* Rechtliches */}
          <div className="col-span-2 md:col-span-2 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
              Rechtliches
            </p>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal("impressum")}
                  className="hover:text-[#141413] dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.impressum}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal("datenschutz")}
                  className="hover:text-[#141413] dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.datenschutz}
                </button>
              </li>
              <li>
                <Link href="/lexikon" className="hover:text-[#141413] dark:hover:text-white transition-colors">
                  Lexikon
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-400">
          <span>© {new Date().getFullYear()} KarriereBuch · {t.footer.developedBy}</span>
          <span className="font-mono">Keine Werbung · Kein Datenverkauf</span>
        </div>
      </div>
    </footer>
  );
}
