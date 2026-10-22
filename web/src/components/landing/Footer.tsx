"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, GraduationCap, MessageSquare, Calculator } from "lucide-react";
import { Translations } from "@/locales";

interface FooterProps {
  t: Translations;
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
}

export function Footer({ t, onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-xs text-stone-500 dark:text-stone-400 font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* 4-Column SEO Mega-Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-stone-200/80 dark:border-stone-800/80">
          {/* Col 1: Brand & Mission (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1E1C1A] flex items-center justify-center shrink-0">
                <Image
                  src="/logo.png"
                  alt="KarriereBuch Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-extrabold text-base text-[#1C1917] dark:text-white">
                Karriere<span className="text-[#E5322D]">Buch</span>
              </span>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              {t.footer.desc}
            </p>
            <div className="pt-1 flex items-center gap-4 text-xs">
              <Link
                href="/about"
                className="font-bold text-[#1C1917] dark:text-white hover:text-[#E5322D] transition-colors"
              >
                {t.nav.about}
              </Link>
              <a
                href="https://kaganbagdemir.de"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E5322D] transition-colors inline-flex items-center gap-1 font-bold text-[#1C1917] dark:text-white"
              >
                <span>kaganbagdemir.de</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Col 2: Bologna & ECTS Tools (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-[#1C1917] dark:text-white flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Kostenlose Studientools</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-[#E5322D] transition-colors">
                  PDF-Modulhandbuch Parser & Graph
                </Link>
              </li>
              <li>
                <Link
                  href="/rechner"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  ECTS- & Notendurchschnitt-Rechner
                </Link>
              </li>
              <li>
                <Link
                  href="/gehaltsrechner"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  IG Metall & DACH Einstiegsgehalt-Rechner
                </Link>
              </li>
              <li>
                <Link
                  href="/vorlagen"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  Prüfungsamt- & Thesis-Vorlagen (Muster)
                </Link>
              </li>
              <li>
                <Link
                  href="/lexikon"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  Studien- & Prüfungsordnungs-Lexikon (A–Z)
                </Link>
              </li>
              <li>
                <Link
                  href="/forum"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  Studierenden-Forum (Erfahrungsberichte)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: DACH Hochschulen (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-[#1C1917] dark:text-white flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>DACH Hochschulen (DE / AT / CH)</span>
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link
                  href="/hochschulen/tu-dortmund-maschinenbau"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  TU Dortmund • Maschinenbau (B.Sc./M.Sc.)
                </Link>
              </li>
              <li>
                <Link
                  href="/hochschulen/fh-dortmund-wirtschaftsinformatik"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  FH Dortmund • Wirtschaftsinformatik
                </Link>
              </li>
              <li>
                <Link
                  href="/hochschulen/rwth-aachen-maschinenbau"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  RWTH Aachen • Maschinenbau & Wing
                </Link>
              </li>
              <li>
                <Link
                  href="/hochschulen/tu-muenchen-informatik"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  TU München (TUM) • Informatik & GOP
                </Link>
              </li>
              <li>
                <Link
                  href="/hochschulen/kit-karlsruhe-maschinenbau"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  KIT Karlsruhe • Maschinenbau & Mechatronik
                </Link>
              </li>
              <li>
                <Link
                  href="/hochschulen/eth-zuerich-maschinenbau-informatik"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  ETH Zürich • Basisprüfung & Studienplan
                </Link>
              </li>
              <li>
                <Link
                  href="/hochschulen/tu-wien-maschinenbau-informatik"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  TU Wien • STEOP & TISS-Studienplan
                </Link>
              </li>
              <li>
                <Link
                  href="/hochschulen"
                  className="font-bold text-[#E5322D] hover:underline"
                >
                  Alle 12 Hochschulen ansehen →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Top Forum Guides (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-[#1C1917] dark:text-white flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Beliebte Foren-Themen</span>
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link
                  href="/forum/tu-dortmund-maschinenbau-master-wahlkatalog-a-und-b-erfahrungen"
                  className="hover:text-[#E5322D] transition-colors line-clamp-1"
                >
                  TU Dortmund Master: Wahlkatalog A & B
                </Link>
              </li>
              <li>
                <Link
                  href="/forum/modulhandbuch-pdf-richtig-lesen-voraussetzungen-turnus-fallen"
                  className="hover:text-[#E5322D] transition-colors line-clamp-1"
                >
                  Modulhandbuch richtig lesen & Turnus-Fallen
                </Link>
              </li>
              <li>
                <Link
                  href="/forum/ig-metall-einstiegsgehalt-2026-bachelor-vs-master-ingenieur-it"
                  className="hover:text-[#E5322D] transition-colors line-clamp-1"
                >
                  IG Metall Einstiegsgehalt: Bachelor vs. Master
                </Link>
              </li>
              <li>
                <Link
                  href="/forum/bafoeg-leistungsnachweis-4-semester-wie-viele-ects-formblatt-5"
                  className="hover:text-[#E5322D] transition-colors line-clamp-1"
                >
                  BAföG Leistungsnachweis 4. Semester (Formblatt 5)
                </Link>
              </li>
              <li>
                <Link
                  href="/forum/180-ects-bachelor-auf-90-ects-master-300-ects-regel-auflagen"
                  className="hover:text-[#E5322D] transition-colors line-clamp-1"
                >
                  180 ECTS Bachelor auf 90 ECTS Master (300 ECTS)
                </Link>
              </li>
              <li>
                <Link
                  href="/forum/klausureinsicht-punkte-holen-widerspruch-bestehensgrenze-tipps"
                  className="hover:text-[#E5322D] transition-colors line-clamp-1"
                >
                  Klausureinsicht: Fehlende Punkte zur 4,0 holen
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs">
            <button
              onClick={() => onOpenLegal("impressum")}
              className="hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors underline-offset-4 hover:underline cursor-pointer"
            >
              {t.nav.impressum}
            </button>
            <button
              onClick={() => onOpenLegal("datenschutz")}
              className="hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors underline-offset-4 hover:underline cursor-pointer"
            >
              {t.nav.datenschutz}
            </button>
            <Link
              href="/sitemap.xml"
              className="hover:text-[#E5322D] transition-colors"
            >
              Sitemap
            </Link>
          </div>

          <div className="text-center sm:text-right space-y-0.5">
            <p>© {new Date().getFullYear()} KarriereBuch. {t.footer.rights}</p>
            <p className="text-[11px] text-[#9CA3AF] dark:text-[#6B7280] font-mono">
              {t.footer.demoUni}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
