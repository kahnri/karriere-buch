"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AboutSection } from "@/components/landing/AboutSection";
import { LegalModal } from "@/components/landing/LegalModal";
import { Locale, translations } from "@/locales";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>("de");
  const [legalModalType, setLegalModalType] = useState<"impressum" | "datenschutz" | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("preferred_locale") as Locale;
    if (saved && (saved === "de" || saved === "tr" || saved === "en")) {
      setLocale(saved);
    }
  }, []);

  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem("preferred_locale", newLocale);
  };

  const t = translations[locale];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F8] dark:bg-[#0F1115] text-[#111827] dark:text-[#F3F4F6] font-sans selection:bg-[#E5322D] selection:text-white transition-colors">
      <Navbar
        currentLocale={locale}
        onLocaleChange={handleLocaleChange}
        t={t}
        onOpenWorkspace={() => router.push("/")}
        onOpenLegal={setLegalModalType}
      />

      <main className="flex-1 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#E5322D] dark:hover:text-[#EF4444] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Zurück zur Startseite / Ana Sayfaya Dön</span>
          </Link>
        </div>

        <AboutSection t={t} />
      </main>

      <Footer t={t} onOpenLegal={setLegalModalType} />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        t={t}
      />
    </div>
  );
}
