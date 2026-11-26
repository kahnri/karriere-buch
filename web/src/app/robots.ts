import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  const allowedPaths = [
    "/",
    "/hub",
    "/berufe",
    "/berufe-vergleich",
    "/brutto-netto",
    "/staedte",
    "/visum-check",
    "/preise",
    "/u/",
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
    "/impressum",
    "/datenschutz",
    "/agb",
    "/kuendigen",
    "/api/og",
    "/api/indexnow",
    "/karrierebuch2026indexnowkey.txt",
    "/sitemap.xml",
    "/llms.txt",
    "/llms-full.txt",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: allowedPaths,
        disallow: ["/api/", "/_next/", "/ops"],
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
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
