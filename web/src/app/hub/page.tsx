import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CareerHubClient } from "@/components/career-hub/CareerHubClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const hubOg = buildOgImageUrl({
  title: "90-Tage KI-Karriere-Hub & Proof-of-Work",
  subtitle: "Skill-Roadmap · Wöchentlicher Berufs-Radar · Teilbares Profil",
  badge: "KARRIERE-HUB · DACH",
  ects: "90 Tage Plan",
  country: "DACH",
});

export const metadata: Metadata = {
  title: "Karriere-Hub: 90-Tage KI-Skill-Roadmap & Wöchentlicher Radar | KarriereBuch",
  description:
    "Dein persönliches Career OS für das KI-Zeitalter: Interaktiver 90-Tage Skill-Graph mit 20-Minuten Praxis-Missionen, rauschfreier wöchentlicher Berufs-Radar und teilbares Proof-of-Work Profil.",
  alternates: {
    canonical: `${SITE_URL}/hub`,
  },
  openGraph: {
    title: "Karriere-Hub: 90-Tage KI-Skill-Roadmap & Wöchentlicher Radar | KarriereBuch",
    description:
      "Interaktive 90-Tage KI-Übergangspläne, wöchentlicher Berufs-Radar und verifizierbare Proof-of-Work Artefakte für den DACH-Arbeitsmarkt.",
    url: `${SITE_URL}/hub`,
    type: "website",
    images: [{ url: hubOg, width: 1200, height: 630, alt: "KarriereBuch 90-Tage-Hub" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karriere-Hub: 90-Tage KI-Skill-Roadmap | KarriereBuch",
    description:
      "Interaktive 90-Tage KI-Übergangspläne, wöchentlicher Berufs-Radar und Proof-of-Work Profil.",
    images: [hubOg],
  },
};

export default function HubPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#121211] flex items-center justify-center text-sm font-semibold text-stone-500">
          Karriere-Hub wird geladen…
        </div>
      }
    >
      <CareerHubClient />
    </Suspense>
  );
}
