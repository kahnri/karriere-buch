import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CareerHubClient } from "@/components/career-hub/CareerHubClient";

export const metadata: Metadata = {
  title: "Karriere-Hub: 90-Tage KI-Skill-Roadmap & Wöchentlicher Radar | KarriereBuch",
  description:
    "Dein persönliches Career OS für das KI-Zeitalter: Interaktiver 90-Tage Skill-Graph mit 20-Minuten Praxis-Missionen, rauschfreier wöchentlicher Berufs-Radar und Proof-of-Work Portfolio.",
  alternates: {
    canonical: "https://karrierebuch.app/hub",
  },
  openGraph: {
    title: "Karriere-Hub: 90-Tage KI-Skill-Roadmap & Wöchentlicher Radar | KarriereBuch",
    description:
      "Interaktive 90-Tage KI-Übergangspläne, wöchentlicher Berufs-Radar und verifizierbare Proof-of-Work Artefakte – 100 % kostenlos im Prototyp testen.",
    url: "https://karrierebuch.app/hub",
    type: "website",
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
