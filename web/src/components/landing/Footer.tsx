"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, GraduationCap, Calculator, Zap } from "lucide-react";
import { Translations } from "@/locales";

interface FooterProps {
  t: Translations;
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
}

export function Footer({ t, onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-[#FAF9F5] dark:bg-[#141312] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-xs text-stone-500 dark:text-stone-400 font-sans transition-colors w-full max-w-[100vw] overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Pre-Footer Callout Banner */}
        <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5322D]">
              100 % Kostenlos • DACH-weit
            </span>
            <h3 className="text-base sm:text-lg font-black text-[#1C1917] dark:text-white tracking-tight">
              Finde deinen Studiengang, vergleiche Unis &amp; plane jedes Semester ohne Engpass
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Alle 700 verifizierten Modulhandbücher an 125 Hochschulen sofort ohne Registrierung entdecken.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/studiengaenge"
              className="px-4 py-2 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-extrabold text-xs shadow-xs transition-colors"
            >
              700 Studiengänge →
            </Link>
            <Link
              href="/hochschulen"
              className="px-4 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#22201E] hover:border-[#E5322D] border border-stone-200 dark:border-stone-700 text-[#1C1917] dark:text-stone-200 font-extrabold text-xs transition-colors"
            >
              125 Hochschulen
            </Link>
            <Link
              href="/vergleich"
              className="px-4 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#22201E] hover:border-[#E5322D] border border-stone-200 dark:border-stone-700 text-[#1C1917] dark:text-stone-200 font-extrabold text-xs transition-colors"
            >
              Uni-Vergleich
            </Link>
          </div>
        </div>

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

          {/* Col 2: Instant Verified Curricula (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-[#1C1917] dark:text-white flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Direktstart: Studiengänge</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/?program=tu-dortmund-mb-msc"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  TU Dortmund • M.Sc. Maschinenbau
                </Link>
              </li>
              <li>
                <Link
                  href="/?program=tu-dortmund-inf-bsc"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  TU Dortmund • B.Sc. Informatik
                </Link>
              </li>
              <li>
                <Link
                  href="/?program=tum-inf-bsc"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  TU München (TUM) • B.Sc. Informatik
                </Link>
              </li>
              <li>
                <Link
                  href="/?program=rwth-wing-bsc"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  RWTH Aachen • B.Sc. Wing (MB)
                </Link>
              </li>
              <li>
                <Link
                  href="/?program=eth-inf-bsc"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  ETH Zürich • B.Sc. Informatik
                </Link>
              </li>
              <li>
                <Link
                  href="/?program=stg-fahrzeug-bsc"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  Uni Stuttgart • B.Sc. Fahrzeugtechnik
                </Link>
              </li>
              <li>
                <Link
                  href="/studiengaenge"
                  className="font-bold text-[#E5322D] hover:underline"
                >
                  Alle 700 Studiengänge ansehen →
                </Link>
              </li>
              <li>
                <Link
                  href="/#eigenes-pdf"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  Eigenes Modulhandbuch (PDF) importieren
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Free Student Tools (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-[#1C1917] dark:text-white flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>Kostenlose Studientools</span>
            </h4>
            <ul className="space-y-2 text-xs">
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
                  href="/abschlussnoten-rechner"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  Wunschnote & Abschlussnoten-Simulator
                </Link>
              </li>
              <li>
                <Link
                  href="/notenumrechner"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  Auslandsnoten-Rechner (Bayerische Formel)
                </Link>
              </li>
              <li>
                <Link
                  href="/bafoeg-check"
                  className="hover:text-[#E5322D] transition-colors font-semibold text-stone-700 dark:text-stone-300"
                >
                  BAföG-Check, Werkstudent (20h) &amp; KVdS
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
                  href="/vergleich"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  Studiengangs- &amp; Hochschul-Vergleich
                </Link>
              </li>
              <li>
                <Link
                  href="/master-check"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  Master-Zulassungs- &amp; 300-ECTS-Rechner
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
                  Studien- & Prüfungsordnungs-Lexikon (50 Begriffe)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: DACH Hochschulen (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-[#1C1917] dark:text-white flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#E5322D]" />
              <span>DACH Hochschulen</span>
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link
                  href="/hochschulen/tu-dortmund-maschinenbau"
                  className="hover:text-[#E5322D] transition-colors"
                >
                  TU Dortmund • Maschinenbau & Info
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
                  KIT Karlsruhe • Maschinenbau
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
                  href="/hochschulen"
                  className="font-bold text-[#E5322D] hover:underline flex items-center justify-between"
                >
                  <span>Alle 125 Hochschulen</span>
                  <span>→</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/studiengaenge"
                  className="font-bold text-[#E5322D] hover:underline flex items-center justify-between pt-1 border-t border-stone-200 dark:border-stone-800"
                >
                  <span>700 Studiengänge (A–Z)</span>
                  <span>→</span>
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
              className="hover:text-[#1C1917] dark:hover:text-white transition-colors cursor-pointer font-semibold"
            >
              {t.nav.impressum}
            </button>
            <button
              onClick={() => onOpenLegal("datenschutz")}
              className="hover:text-[#1C1917] dark:hover:text-white transition-colors cursor-pointer font-semibold"
            >
              {t.nav.datenschutz}
            </button>
            <span className="text-stone-400 dark:text-stone-500">
              100% Kostenlos • Keine Werbung • Kein Datenverkauf
            </span>
          </div>

          <div className="text-center sm:text-right text-[11px] text-stone-400 dark:text-stone-500">
            © {new Date().getFullYear()} KarriereBuch • {t.footer.developedBy}
          </div>
        </div>
      </div>
    </footer>
  );
}
