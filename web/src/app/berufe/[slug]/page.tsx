import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_AI_CAREER_ROLES, getAiRoleBySlug } from "@/data/ai_career_roles";
import { BerufDetailClient } from "@/components/career-hub/BerufDetailClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

export function generateStaticParams() {
  return ALL_AI_CAREER_ROLES.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getAiRoleBySlug(slug);
  if (!role) {
    return { title: "Berufs-Report nicht gefunden | KarriereBuch" };
  }

  const title = `Ersetzt KI ${role.title.de} 2026? Aufgaben-Röntgen, Gehalt & 90-Tage-Plan`;
  const description = `${role.shortSummary.de} DACH-Gehalt AI-Ready: ${role.dachSalaryAiReady} (${role.salaryUpliftPct}). Interaktive 90-Tage-Skill-Roadmap & Karriere-Pivots.`;
  const canonicalUrl = `${SITE_URL}/berufe/${role.slug}`;
  const ogImageUrl = buildOgImageUrl({
    title: `${role.title.de} im KI-Zeitalter 2026`,
    subtitle: `KI-Risiko ${role.baseAutomationRisk}% · AI-Ready Gehalt ${role.dachSalaryAiReady} (${role.salaryUpliftPct})`,
    badge: role.badge,
    ects: `Resilienz ${100 - role.baseAutomationRisk}/100`,
    country: "DACH",
  });

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: role.title.de }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function BerufDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getAiRoleBySlug(slug);
  if (!role) notFound();

  const canonicalUrl = `${SITE_URL}/berufe/${role.slug}`;
  const sameCategoryRoles = ALL_AI_CAREER_ROLES.filter(
    (r) => r.slug !== role.slug && r.category === role.category
  );
  const relatedRoles =
    sameCategoryRoles.length >= 4
      ? sameCategoryRoles.slice(0, 4)
      : [
          ...sameCategoryRoles,
          ...ALL_AI_CAREER_ROLES.filter(
            (r) => r.slug !== role.slug && r.category !== role.category
          ),
        ].slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "KarriereBuch", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Berufe 2026", item: `${SITE_URL}/berufe` },
          { "@type": "ListItem", position: 3, name: role.title.de, item: canonicalUrl },
        ],
      },
      {
        "@type": "Occupation",
        name: role.title.de,
        description: role.shortSummary.de,
        occupationLocation: {
          "@type": "Country",
          name: "Deutschland, Österreich, Schweiz (DACH)",
        },
        skills: role.skillRoadmap.map((s) => s.title.de).join(", "),
      },
      {
        "@type": "FAQPage",
        mainEntity: role.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BerufDetailClient role={role} relatedRoles={relatedRoles} />
    </>
  );
}
