import { MetadataRoute } from "next";
import { FORUM_THREADS } from "@/data/forum_posts";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";
import { LEXIKON_TERMS } from "@/data/lexikon_terms";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://karrierebuch.app";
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
      url: `${baseUrl}/forum`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/hochschulen`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/llms-full.txt`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          de: `${baseUrl}/about?lang=de`,
          tr: `${baseUrl}/about?lang=tr`,
          en: `${baseUrl}/about?lang=en`,
        },
      },
    },
  ];

  const forumRoutes: MetadataRoute.Sitemap = FORUM_THREADS.map((thread) => ({
    url: `${baseUrl}/forum/${thread.slug}`,
    lastModified: new Date(thread.lastActivityAt),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const universityRoutes: MetadataRoute.Sitemap = SEO_UNIVERSITIES.map(
    (uni) => ({
      url: `${baseUrl}/hochschulen/${uni.slug}`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const lexikonRoutes: MetadataRoute.Sitemap = LEXIKON_TERMS.map((term) => ({
    url: `${baseUrl}/lexikon/${term.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...forumRoutes,
    ...universityRoutes,
    ...lexikonRoutes,
  ];
}
