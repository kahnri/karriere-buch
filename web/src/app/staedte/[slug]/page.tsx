import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DACH_CITIES, getDachCityBySlug } from "@/data/dachCities";
import { StadtDetailClient } from "@/components/career-hub/StadtDetailClient";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

export function generateStaticParams() {
  return DACH_CITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = getDachCityBySlug(slug);
  if (!city) return { title: "Stadt nicht gefunden" };

  const title = `Gehalt, Warmmiete & Netto-Kaufkraft in ${city.name.de} 2026`;
  const description = `${city.summary.de} Typische Warmmiete: ${city.rentWarmMonthly} €, Gehaltsfaktor ${Math.round(
    (city.salaryFactor - 1) * 100,
  )}% im DACH-Vergleich.`;
  const canonical = `${SITE_URL}/staedte/${city.slug}`;
  const ogUrl = buildOgImageUrl({
    title: `${city.name.de}: Gehalt & Netto nach Miete 2026`,
    subtitle: `Warmmiete ~${city.rentWarmMonthly} € · Top-Branchen: ${city.topSectors.de}`,
    badge: `${city.region} · ${city.country}`,
    ects: `Faktor ${city.salaryFactor}x`,
    country: city.country,
  });

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | KarriereBuch`,
      description,
      url: canonical,
      type: "article",
      images: [{ url: ogUrl, width: 1200, height: 630, alt: city.name.de }],
    },
  };
}

export default async function StadtDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = getDachCityBySlug(slug);
  if (!city) notFound();

  const otherCities = DACH_CITIES.filter((c) => c.slug !== city.slug).slice(0, 8);
  return <StadtDetailClient city={city} otherCities={otherCities} />;
}
