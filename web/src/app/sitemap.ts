import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://karrierebuch.app";
  const currentDate = new Date();

  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          de: `${baseUrl}/?lang=de`,
          tr: `${baseUrl}/?lang=tr`,
          en: `${baseUrl}/?lang=en`,
        },
      },
    },
  ];
}
