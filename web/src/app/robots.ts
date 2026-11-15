import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const allowedPaths = [
    "/",
    "/hochschulen",
    "/studiengaenge",
    "/rechner",
    "/abschlussnoten-rechner",
    "/notenumrechner",
    "/bafoeg-check",
    "/gehaltsrechner",
    "/vergleich",
    "/master-check",
    "/vorlagen",
    "/lexikon",
    "/about",
    "/api/og",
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
          "Perplexity-User",
          "ClaudeBot",
          "Claude-Web",
          "Claude-SearchBot",
          "anthropic-ai",
          "Google-Extended",
          "Applebot-Extended",
          "DuckAssistBot",
          "Meta-ExternalAgent",
          "YouBot",
          "cohere-ai",
        ],
        allow: allowedPaths,
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://karrierebuch.app/sitemap.xml",
  };
}
