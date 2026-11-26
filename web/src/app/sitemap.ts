import { MetadataRoute } from "next";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";
import { LEXIKON_TERMS } from "@/data/lexikon_terms";
import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { DACH_CITIES } from "@/data/dachCities";
import { SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const currentDate = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
      alternates: {
        languages: {
          de: `${baseUrl}/?lang=de`,
          tr: `${baseUrl}/?lang=tr`,
          en: `${baseUrl}/?lang=en`,
        },
      },
    },
    {
      url: `${baseUrl}/hub`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/berufe`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/berufe-vergleich`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/brutto-netto`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${baseUrl}/staedte`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/visum-check`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/preise`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/rechner`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/gehaltsrechner`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/vorlagen`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/lexikon`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hochschulen`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/abschlussnoten-rechner`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/notenumrechner`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/bafoeg-check`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/studiengaenge`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/vergleich`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/master-check`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/impressum`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/datenschutz`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/agb`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/kuendigen`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/llms-full.txt`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const aiRoleRoutes: MetadataRoute.Sitemap = ALL_AI_CAREER_ROLES.map((role) => ({
    url: `${baseUrl}/berufe/${role.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.95,
  }));

  const cityRoutes: MetadataRoute.Sitemap = DACH_CITIES.map((city) => ({
    url: `${baseUrl}/staedte/${city.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.92,
  }));

  const programRoutes: MetadataRoute.Sitemap = VERIFIED_PROGRAMS.map((prog) => ({
    url: `${baseUrl}/studiengaenge/${prog.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.95,
  }));

  const universityRoutes: MetadataRoute.Sitemap = SEO_UNIVERSITIES.map((uni) => ({
    url: `${baseUrl}/hochschulen/${uni.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const lexikonRoutes: MetadataRoute.Sitemap = LEXIKON_TERMS.map((term) => ({
    url: `${baseUrl}/lexikon/${term.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...aiRoleRoutes,
    ...cityRoutes,
    ...programRoutes,
    ...universityRoutes,
    ...lexikonRoutes,
  ];
}
