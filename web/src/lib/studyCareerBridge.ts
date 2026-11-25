import { ALL_AI_CAREER_ROLES, type AiCareerRole } from "@/data/ai_career_roles";
import type { ProgramCategory } from "@/data/curricula/programFactory";

const KEYWORD_RULES: Array<{ keywords: string[]; slugs: string[] }> = [
  {
    keywords: ["wirtschaftsinformatik", "winfo", "information systems", "business informatics"],
    slugs: [
      "wirtschaftsinformatiker",
      "sap-erp-consultant",
      "product-manager",
      "data-controlling",
      "software-engineer",
    ],
  },
  {
    keywords: ["data", "ki", "ai", "artificial intelligence", "machine learning", "statistik", "mathematik", "physik"],
    slugs: [
      "data-scientist-ml",
      "ai-engineer-llm",
      "data-engineer",
      "software-engineer",
      "versicherung-aktuar",
    ],
  },
  {
    keywords: ["cyber", "security", "it-sicherheit", "netz", "cloud"],
    slugs: [
      "cybersecurity-cloud",
      "cloud-architect",
      "devops-platform-engineer",
      "software-engineer",
    ],
  },
  {
    keywords: ["informatik", "computer science", "software", "medieninformatik"],
    slugs: [
      "software-engineer",
      "frontend-web-developer",
      "devops-platform-engineer",
      "data-scientist-ml",
      "cybersecurity-cloud",
    ],
  },
  {
    keywords: ["fahrzeug", "automotive", "verkehr"],
    slugs: [
      "fahrzeugtechnik-automotive",
      "maschinenbau-ingenieur",
      "embedded-engineer",
      "qualitaetsmanagement-qm",
    ],
  },
  {
    keywords: ["luft", "raumfahrt", "aerospace"],
    slugs: [
      "luft-raumfahrt-ingenieur",
      "maschinenbau-ingenieur",
      "embedded-engineer",
      "project-manager",
    ],
  },
  {
    keywords: ["mechatronik", "robotik", "automation", "automatisierung"],
    slugs: [
      "mechatronik-robotik-ingenieur",
      "embedded-engineer",
      "elektrotechnik-ingenieur",
      "maschinenbau-ingenieur",
    ],
  },
  {
    keywords: ["elektrotechnik", "informationstechnik", "etit", "elektronik", "mikroelektronik"],
    slugs: [
      "elektrotechnik-ingenieur",
      "embedded-engineer",
      "energietechnik-erneuerbare",
      "cybersecurity-cloud",
    ],
  },
  {
    keywords: ["wirtschaftsingenieur", "wing"],
    slugs: [
      "wirtschaftsingenieur",
      "supply-chain-ops",
      "project-manager",
      "management-consultant",
      "produktmanager-industrie",
    ],
  },
  {
    keywords: ["bauingenieur", "bauwesen", "architektur", "stadtplanung", "raumplanung", "immobilien"],
    slugs: [
      "bauingenieur-bauleitung",
      "architekt-innenarchitekt",
      "stadtplanung-raumplanung",
      "immobilien-asset-management",
    ],
  },
  {
    keywords: ["umwelt", "energie", "nachhaltigkeit", "klima", "geowissenschaft", "erneuerbar"],
    slugs: [
      "energietechnik-erneuerbare",
      "umwelt-nachhaltigkeit-esg",
      "verfahrenstechnik-chemie",
      "bauingenieur-bauleitung",
    ],
  },
  {
    keywords: ["chemie", "verfahrenstechnik", "biotechnologie", "biologie", "pharma", "pharmazie", "medizintechnik"],
    slugs: [
      "verfahrenstechnik-chemie",
      "pharma-biotech-rd",
      "medizintechnik-ingenieur",
      "apotheker-pharmazie",
    ],
  },
  {
    keywords: ["medizin", "humanmedizin", "zahnmedizin", "pflege", "gesundheit", "therapie"],
    slugs: [
      "arzt-klinik-medizin",
      "zahnarzt-zahnmedizin",
      "pflege-gesundheitsmanagement",
      "pharma-biotech-rd",
    ],
  },
  {
    keywords: ["psychologie", "sozial", "pädagogik", "lehramt", "bildung"],
    slugs: [
      "psychologe-therapie",
      "lehrer-dozent-bildung",
      "sozialarbeiter-sozialpaedagogik",
      "hr-recruiting",
    ],
  },
  {
    keywords: ["jura", "rechtswissenschaft", "law", "wirtschaftsrecht", "verwaltung"],
    slugs: [
      "rechtsanwalt-kanzlei",
      "corporate-legal",
      "compliance-aml-officer",
      "datenschutz-ai-governance",
      "oeffentliche-verwaltung",
    ],
  },
  {
    keywords: ["finance", "finanz", "bank", "accounting", "steuer", "audit", "vwl", "volkswirtschaft"],
    slugs: [
      "data-controlling",
      "accounting-tax",
      "investment-ma-analyst",
      "wirtschaftspruefer-audit",
      "bankkaufmann-finance",
    ],
  },
  {
    keywords: ["marketing", "medien", "kommunikation", "design", "journalismus", "pr"],
    slugs: [
      "marketing-manager",
      "product-designer",
      "seo-performance-marketing",
      "ecommerce-manager",
      "grafik-brand-designer",
    ],
  },
  {
    keywords: ["logistik", "supply chain", "einkauf"],
    slugs: [
      "supply-chain-ops",
      "logistik-spedition",
      "einkauf-procurement",
      "wirtschaftsingenieur",
    ],
  },
  {
    keywords: ["bwl", "betriebswirtschaft", "management", "business"],
    slugs: [
      "management-consultant",
      "data-controlling",
      "product-manager",
      "marketing-manager",
      "sales-account-executive",
    ],
  },
];

const CATEGORY_FALLBACK: Record<ProgramCategory, string[]> = {
  informatik: [
    "software-engineer",
    "data-scientist-ml",
    "devops-platform-engineer",
    "cybersecurity-cloud",
  ],
  maschinenbau: [
    "maschinenbau-ingenieur",
    "wirtschaftsingenieur",
    "qualitaetsmanagement-qm",
    "supply-chain-ops",
  ],
  elektrotechnik: [
    "embedded-engineer",
    "energietechnik-erneuerbare",
    "cybersecurity-cloud",
    "maschinenbau-ingenieur",
  ],
  wing_winfo: [
    "wirtschaftsingenieur",
    "sap-erp-consultant",
    "product-manager",
    "management-consultant",
  ],
  bau_umwelt: [
    "bauingenieur-bauleitung",
    "architekt-innenarchitekt",
    "energietechnik-erneuerbare",
    "project-manager",
  ],
  wirtschaft_recht: [
    "management-consultant",
    "data-controlling",
    "accounting-tax",
    "rechtsanwalt-kanzlei",
  ],
  natur_gesundheit: [
    "pharma-biotech-rd",
    "arzt-klinik-medizin",
    "verfahrenstechnik-chemie",
    "psychologe-therapie",
  ],
};

export function matchCareerRolesForStudy(
  queryText: string,
  category?: ProgramCategory,
  limit = 3,
): AiCareerRole[] {
  const hay = queryText.toLowerCase();
  const bySlug = new Map<string, AiCareerRole>(
    ALL_AI_CAREER_ROLES.map((r) => [r.slug, r]),
  );

  const picked: AiCareerRole[] = [];
  const seen = new Set<string>();

  const pushSlug = (slug: string) => {
    if (seen.has(slug)) return;
    const found = bySlug.get(slug);
    if (found) {
      seen.add(slug);
      picked.push(found);
    }
  };

  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some((kw) => hay.includes(kw))) {
      for (const s of rule.slugs) {
        pushSlug(s);
        if (picked.length >= limit) return picked;
      }
    }
  }

  if (category && CATEGORY_FALLBACK[category]) {
    for (const s of CATEGORY_FALLBACK[category]) {
      pushSlug(s);
      if (picked.length >= limit) return picked;
    }
  }

  for (const fallback of [
    "junior-absolvent",
    "software-engineer",
    "wirtschaftsingenieur",
    "management-consultant",
  ]) {
    pushSlug(fallback);
    if (picked.length >= limit) return picked;
  }

  return picked.slice(0, limit);
}
