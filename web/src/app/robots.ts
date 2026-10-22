import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const allowedPaths = [
    "/",
    "/forum",
    "/hochschulen",
    "/rechner",
    "/gehaltsrechner",
    "/vorlagen",
    "/lexikon",
    "/about",
    "/sitemap.xml",
    "/llms.txt",
    "/llms-full.txt",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: allowedPaths,
        disallow: ["/api/", "/_next/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "PerplexityBot",
          "ClaudeBot",
          "anthropic-ai",
          "Google-Extended",
          "Applebot-Extended",
          "cohere-ai",
        ],
        allow: allowedPaths,
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://karrierebuch.app/sitemap.xml",
  };
}
