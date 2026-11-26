import type { LocalizedText } from "@/data/career_roles/types";
import type { DachCountry } from "@/lib/dachTaxCalculator";

export interface DachCityProfile {
  slug: string;
  country: DachCountry;
  name: LocalizedText;
  region: string;
  /** Multiplier relative to DACH median gross salary (1.00 = baseline). */
  salaryFactor: number;
  /** Typical 1-bedroom Warmmiete (50–55 m² central/well-connected) in EUR/month. */
  rentWarmMonthly: number;
  /** Typical non-rent monthly living costs (food, transit, insurance/misc) in EUR/month. */
  livingOtherMonthly: number;
  topSectors: LocalizedText;
  summary: LocalizedText;
  featuredRoleSlugs: string[];
}

export const DACH_CITIES: DachCityProfile[] = [
  {
    slug: "muenchen",
    country: "DE",
    name: { de: "München", en: "Munich", tr: "Münih" },
    region: "Bayern",
    salaryFactor: 1.16,
    rentWarmMonthly: 1650,
    livingOtherMonthly: 980,
    topSectors: {
      de: "AI & Cloud, Automotive, Aerospace, Versicherung, MedTech",
      en: "AI & Cloud, Automotive, Aerospace, Insurance, MedTech",
      tr: "AI & Bulut, Otomotiv, Havacılık, Sigorta, Tıp Teknolojisi",
    },
    summary: {
      de: "Höchstes Gehaltsniveau in Deutschland (starker IG-Metall- & Big-Tech-Standort), jedoch anspruchsvollster Wohnungsmarkt der Bundesrepublik.",
      en: "Highest gross salaries in Germany driven by Big Tech, DAX headquarters, and aerospace, balanced against Germany's highest rents.",
      tr: "Big Tech, DAX merkezleri ve havacılık sayesinde Almanya'nın en yüksek brüt maaşları; ancak kira maliyetleri de ülke zirvesinde.",
    },
    featuredRoleSlugs: ["ai-engineer-llm", "fahrzeugtechnik-automotive", "luft-raumfahrt-ingenieur"],
  },
  {
    slug: "zuerich",
    country: "CH",
    name: { de: "Zürich", en: "Zurich", tr: "Zürih" },
    region: "Kanton Zürich",
    salaryFactor: 1.62,
    rentWarmMonthly: 2450,
    livingOtherMonthly: 1550,
    topSectors: {
      de: "Big Tech, Banking & Quant, KI-Forschung, Rückversicherung",
      en: "Big Tech, Banking & Quant, AI Research, Reinsurance",
      tr: "Big Tech, Bankacılık & Finans, AI Araştırma, Reasürans",
    },
    summary: {
      de: "Europas Spitzenreiter beim realen Netto-Sparpotenzial dank hoher Gehälter und moderater Schweizer Abgaben – trotz sehr hoher Mieten.",
      en: "Europe's leader in monthly net savings thanks to high compensation and lower Swiss tax burden, easily offsetting steep housing costs.",
      tr: "Çok yüksek kiraya rağmen yüksek maaşlar ve düşük İsviçre vergi yükü sayesinde Avrupa'nın aylık net birikim lideri.",
    },
    featuredRoleSlugs: ["software-engineer", "bankkaufmann-finance", "data-scientist-ml"],
  },
  {
    slug: "frankfurt",
    country: "DE",
    name: { de: "Frankfurt am Main", en: "Frankfurt", tr: "Frankfurt" },
    region: "Hessen",
    salaryFactor: 1.13,
    rentWarmMonthly: 1420,
    livingOtherMonthly: 940,
    topSectors: {
      de: "Banking, M&A, Wirtschaftskanzleien, Cloud-Rechenzentren, Beratung",
      en: "Banking, M&A, Corporate Law, Cloud Data Centers, Consulting",
      tr: "Bankacılık, M&A, Uluslararası Hukuk, Bulut Veri Merkezleri, Danışmanlık",
    },
    summary: {
      de: "Finanz-, Kanzlei- und Rechenzentrums-Drehscheibe Kontinentaleuropas mit überdurchschnittlichen Einstiegs- und Bonus-Paketen.",
      en: "Continental Europe's financial, legal, and cloud-interconnect capital with top-tier compensation and bonus structures.",
      tr: "Kıta Avrupası'nın finans, hukuk ve bulut altyapı merkezi; güçlü başlangıç maaşları ve prim paketleri sunar.",
    },
    featuredRoleSlugs: ["investment-ma-analyst", "rechtsanwalt-kanzlei", "compliance-aml-officer"],
  },
  {
    slug: "berlin",
    country: "DE",
    name: { de: "Berlin", en: "Berlin", tr: "Berlin" },
    region: "Berlin",
    salaryFactor: 1.04,
    rentWarmMonthly: 1340,
    livingOtherMonthly: 900,
    topSectors: {
      de: "AI Startups, SaaS, Product & Design, Politik & Verwaltung, Digital Health",
      en: "AI Startups, SaaS, Product & Design, Policy & GovTech, Digital Health",
      tr: "AI Girişimleri, SaaS, Ürün & Tasarım, Kamu & Teknoloji, Dijital Sağlık",
    },
    summary: {
      de: "Größtes englischsprachiges Startup- und KI-Ökosystem im DACH-Raum – ideal für Product Engineers, AI-Teams und internationale Fachkräfte.",
      en: "Largest English-friendly AI and startup hub in DACH — prime market for Product Engineers, UX, and international talent.",
      tr: "DACH bölgesinin İngilizce çalışmaya en açık AI ve girişim merkezi; ürün, yazılım ve uluslararası uzmanlar için birincil durak.",
    },
    featuredRoleSlugs: ["product-manager", "frontend-web-developer", "ai-engineer-llm"],
  },
  {
    slug: "hamburg",
    country: "DE",
    name: { de: "Hamburg", en: "Hamburg", tr: "Hamburg" },
    region: "Hamburg",
    salaryFactor: 1.07,
    rentWarmMonthly: 1320,
    livingOtherMonthly: 920,
    topSectors: {
      de: "Logistik & Welthandel, Luftfahrt, E-Commerce, Medien, Erneuerbare Energien",
      en: "Logistics & Trade, Aviation, E-Commerce, Media, Renewables",
      tr: "Lojistik & Deniz Ticareti, Havacılık, E-Ticaret, Medya, Yenilenebilir Enerji",
    },
    summary: {
      de: "Starker Mix aus globaler Logistik, Luftfahrt-Industrie, großen E-Commerce-Plattformen und hoher Lebensqualität.",
      en: "Balanced powerhouse across global logistics, aviation engineering, major e-commerce platforms, and wind energy.",
      tr: "Küresel lojistik, havacılık mühendisliği, büyük e-ticaret şirketleri ve rüzgar enerjisini yüksek yaşam kalitesiyle birleştirir.",
    },
    featuredRoleSlugs: ["logistik-spedition", "ecommerce-manager", "luft-raumfahrt-ingenieur"],
  },
  {
    slug: "stuttgart",
    country: "DE",
    name: { de: "Stuttgart", en: "Stuttgart", tr: "Stuttgart" },
    region: "Baden-Württemberg",
    salaryFactor: 1.12,
    rentWarmMonthly: 1280,
    livingOtherMonthly: 900,
    topSectors: {
      de: "Maschinenbau, Robotik, Embedded Systems, Automotive, Enterprise IT",
      en: "Mechanical Engineering, Robotics, Embedded, Automotive, Enterprise IT",
      tr: "Makine Mühendisliği, Robotik, Gömülü Sistemler, Otomotiv, Kurumsal BT",
    },
    summary: {
      de: "Baden-Württembergs Ingenieur-Herzstück mit exzellenten IG-Metall-Tarifen (EG 13–17) und moderateren Mieten als München.",
      en: "Engineering core of Baden-Württemberg offering top IG Metall pay bands with lower housing costs than Munich.",
      tr: "Güçlü IG Metall sendika maaşları ve Münih'e kıyasla daha dengeli kiralarıyla mühendislik ve robotik üssü.",
    },
    featuredRoleSlugs: ["maschinenbau-ingenieur", "embedded-engineer", "mechatronik-robotik-ingenieur"],
  },
  {
    slug: "wien",
    country: "AT",
    name: { de: "Wien", en: "Vienna", tr: "Viyana" },
    region: "Österreich",
    salaryFactor: 0.97,
    rentWarmMonthly: 1040,
    livingOtherMonthly: 860,
    topSectors: {
      de: "IT & CEE-Headquarters, Pharma & Life Sciences, Verwaltung, Finanzwesen",
      en: "IT & CEE Headquarters, Life Sciences, Public Sector, Banking",
      tr: "BT & Orta Avrupa Merkezleri, İlaç & Yaşam Bilimleri, Kamu, Bankacılık",
    },
    summary: {
      de: "Dank 13./14. Monatsgehalt (mit nur 6 % versteuert) und sozialem Wohnbau eine der besten Netto-Kaufkraft-Metropolen Europas.",
      en: "With tax-advantaged 13th/14th salaries and moderate rents, Vienna delivers exceptional real quality of life.",
      tr: "Düşük vergili 13. ve 14. maaş sistemi ve uygun konut piyasasıyla Avrupa'nın en yüksek yaşam kalitesi ve alım gücü dengesi.",
    },
    featuredRoleSlugs: ["software-engineer", "pharma-biotech-rd", "data-controlling"],
  },
  {
    slug: "duesseldorf",
    country: "DE",
    name: { de: "Düsseldorf", en: "Düsseldorf", tr: "Düsseldorf" },
    region: "Nordrhein-Westfalen",
    salaryFactor: 1.06,
    rentWarmMonthly: 1180,
    livingOtherMonthly: 880,
    topSectors: {
      de: "Unternehmensberatung, Telekommunikation, Industrie-Konzerne, Recht & B2B-Sales",
      en: "Management Consulting, Telecom, Industrial HQs, Corporate Law & Sales",
      tr: "Yönetim Danışmanlığı, Telekomünikasyon, Sanayi Merkezleri, Hukuk & B2B Satış",
    },
    summary: {
      de: "Top-Standort für Strategieberatung, internationale Konzernzentralen und B2B-Vertrieb mit kurzer Anbindung ans gesamte Rheinland.",
      en: "Premier NRW hub for strategy consulting, international corporate headquarters, and enterprise B2B sales.",
      tr: "Strateji danışmanlığı, uluslararası şirket merkezleri ve kurumsal B2B satış için Kuzey Ren-Vestfalya'nın iş merkezi.",
    },
    featuredRoleSlugs: ["management-consultant", "sales-account-executive", "corporate-legal"],
  },
  {
    slug: "koeln",
    country: "DE",
    name: { de: "Köln", en: "Cologne", tr: "Köln" },
    region: "Nordrhein-Westfalen",
    salaryFactor: 1.04,
    rentWarmMonthly: 1210,
    livingOtherMonthly: 880,
    topSectors: {
      de: "Versicherung, Medien & Creator Economy, Handel, Chemie-Gürtel, IT",
      en: "Insurance, Media & Content, Retail, Chemical Belt, IT",
      tr: "Sigortacılık, Medya & İçerik, Perakende, Kimya Havzası, BT",
    },
    summary: {
      de: "Deutschlands Versicherungs- und Medien-Metropole mit breitem Arbeitsmarkt für IT, Aktuariat, Marketing und Chemie-Ingenieure.",
      en: "Major insurance, media, and chemical-corridor hub offering broad career paths across IT, risk, and digital commerce.",
      tr: "Sigorta, medya ve kimya koridorunun kesişim noktası; BT, aktüerya ve dijital pazarlama için çok geniş iş piyasası.",
    },
    featuredRoleSlugs: ["versicherung-aktuar", "video-content-producer", "verfahrenstechnik-chemie"],
  },
  {
    slug: "dortmund",
    country: "DE",
    name: { de: "Dortmund", en: "Dortmund", tr: "Dortmund" },
    region: "Nordrhein-Westfalen",
    salaryFactor: 0.95,
    rentWarmMonthly: 760,
    livingOtherMonthly: 790,
    topSectors: {
      de: "IT-Dienstleister, Logistik-Forschung, Versicherung, Energietechnik, Mittelstand",
      en: "IT Engineering, Logistics Tech, Insurance, Energy Grids, Mittelstand",
      tr: "BT Mühendisliği, Lojistik Teknolojileri, Sigorta, Enerji, Mittelstand",
    },
    summary: {
      de: "Starker Technologie- und Hochschulstandort (TU/FH Dortmund) mit extrem attraktiver Netto-Kaufkraft dank niedriger Wohnkosten.",
      en: "High-value tech and university hub (TU/FH Dortmund) where low housing costs unlock surprisingly strong monthly net savings.",
      tr: "Güçlü üniversite ve teknoloji ekosistemi (TU/FH Dortmund); düşük kira sayesinde maaştan geriye kalan net tasarruf çok yüksek.",
    },
    featuredRoleSlugs: ["software-engineer", "wirtschaftsinformatiker", "energietechnik-erneuerbare"],
  },
  {
    slug: "basel",
    country: "CH",
    name: { de: "Basel", en: "Basel", tr: "Basel" },
    region: "Nordwestschweiz",
    salaryFactor: 1.54,
    rentWarmMonthly: 1890,
    livingOtherMonthly: 1420,
    topSectors: {
      de: "Globale Pharma & Biotech, Chemie, MedTech, Data Science, Logistik",
      en: "Global Pharma & Biotech, Chemistry, MedTech, Data Science",
      tr: "Küresel İlaç & Biyoteknoloji, Kimya, MedTech, Veri Bilimi",
    },
    summary: {
      de: "Weltzentrum für Pharma, Biotech und Life-Science-IT – Schweizer Spitzengehälter bei spürbar günstigeren Mieten als Zürich.",
      en: "Global life-sciences and pharma capital delivering Swiss top-tier salaries with noticeably lower rents than Zurich.",
      tr: "Dünyanın ilaç ve biyoteknoloji başkenti; İsviçre maaş seviyesini Zürih'ten daha makul kiralarla sunar.",
    },
    featuredRoleSlugs: ["pharma-biotech-rd", "verfahrenstechnik-chemie", "data-scientist-ml"],
  },
  {
    slug: "bern",
    country: "CH",
    name: { de: "Bern", en: "Bern", tr: "Bern" },
    region: "Kanton Bern",
    salaryFactor: 1.46,
    rentWarmMonthly: 1680,
    livingOtherMonthly: 1380,
    topSectors: {
      de: "Bundesverwaltung & GovTech, Telekom, Medizintechnik, Energie",
      en: "Federal GovTech, Telecom, MedTech, Energy & Infrastructure",
      tr: "Kamu Teknolojileri, Telekom, Tıp Teknolojisi, Enerji & Altyapı",
    },
    summary: {
      de: "Hohe Arbeitsplatzsicherheit, exzellente Work-Life-Balance und starke Nachfrage nach IT-, Verwaltungs- und MedTech-Spezialisten.",
      en: "High job stability, calm pace of life, and strong demand across GovTech, telecom, and precision MedTech.",
      tr: "Yüksek iş güvencesi, sakin yaşam temposu ve GovTech, telekom ile tıp teknolojisinde güçlü uzman talebi.",
    },
    featuredRoleSlugs: ["medizintechnik-ingenieur", "cybersecurity-cloud", "oeffentliche-verwaltung"],
  },
  {
    slug: "karlsruhe",
    country: "DE",
    name: { de: "Karlsruhe", en: "Karlsruhe", tr: "Karlsruhe" },
    region: "Baden-Württemberg",
    salaryFactor: 1.05,
    rentWarmMonthly: 980,
    livingOtherMonthly: 830,
    topSectors: {
      de: "KI & Informatik (KIT), Cybersecurity, Enterprise Software, Energie",
      en: "AI & CS (KIT), Cybersecurity, Enterprise Software, Energy",
      tr: "AI & Bilgisayar Bilimi (KIT), Siber Güvenlik, Kurumsal Yazılım, Enerji",
    },
    summary: {
      de: "Eines der dichtesten Informatik- und KI-Cluster Europas rund ums KIT mit starkem Gehalts-zu-Miete-Verhältnis.",
      en: "One of Europe's densest computer-science and AI clusters around KIT with an outstanding salary-to-rent ratio.",
      tr: "KIT çevresinde şekillenen Avrupa'nın en yoğun yazılım ve AI kümelerinden biri; maaş/kira dengesi çok güçlü.",
    },
    featuredRoleSlugs: ["ai-engineer-llm", "cybersecurity-cloud", "sap-erp-consultant"],
  },
  {
    slug: "darmstadt",
    country: "DE",
    name: { de: "Darmstadt", en: "Darmstadt", tr: "Darmstadt" },
    region: "Hessen",
    salaryFactor: 1.06,
    rentWarmMonthly: 1060,
    livingOtherMonthly: 840,
    topSectors: {
      de: "Pharma & Chemie, Raumfahrt (ESA/ESOC), Cybersecurity, KI",
      en: "Pharma & Chemicals, Space Ops (ESA/ESOC), Cybersecurity, AI",
      tr: "İlaç & Kimya, Uzay Operasyonları (ESA), Siber Güvenlik, AI",
    },
    summary: {
      de: "Wissenschaftsstadt im Rhein-Main-Gebiet mit Spitzengehältern in Chemie/Pharma, Raumfahrt und IT-Sicherheit.",
      en: "Science hub in the Rhine-Main metro combining space operations, global pharma/chem, and cybersecurity.",
      tr: "Ren-Main bölgesinin bilim kenti; uzay operasyonları, ilaç/kimya ve siber güvenlikte üst bant maaşlar.",
    },
    featuredRoleSlugs: ["pharma-biotech-rd", "cybersecurity-cloud", "luft-raumfahrt-ingenieur"],
  },
  {
    slug: "aachen",
    country: "DE",
    name: { de: "Aachen", en: "Aachen", tr: "Aachen" },
    region: "Nordrhein-Westfalen",
    salaryFactor: 0.98,
    rentWarmMonthly: 840,
    livingOtherMonthly: 800,
    topSectors: {
      de: "RWTH Deep-Tech, Robotik, Batterie- & Energietechnik, Maschinenbau",
      en: "RWTH Deep-Tech, Robotics, Battery & Energy Tech, Mechanical R&D",
      tr: "RWTH Derin Teknoloji, Robotik, Batarya & Enerji, Makine Ar-Ge",
    },
    summary: {
      de: "Top-Einstiegsmarkt für Ingenieure, Werkstudenten und Deep-Tech-Spin-offs rund um den RWTH Campus bei moderaten Wohnkosten.",
      en: "Prime launchpad for R&D engineers, working students, and deep-tech spin-offs around RWTH Aachen.",
      tr: "RWTH Aachen kampüsü çevresinde Ar-Ge mühendisleri, Werkstudent'ler ve derin teknoloji girişimleri için ideal merkez.",
    },
    featuredRoleSlugs: ["mechatronik-robotik-ingenieur", "energietechnik-erneuerbare", "werkstudent-software-data"],
  },
  {
    slug: "nuernberg",
    country: "DE",
    name: { de: "Nürnberg & Erlangen", en: "Nuremberg & Erlangen", tr: "Nürnberg & Erlangen" },
    region: "Bayern",
    salaryFactor: 1.03,
    rentWarmMonthly: 960,
    livingOtherMonthly: 830,
    topSectors: {
      de: "Medizintechnik, Industrieelektronik, Energietechnik, Steuer-/DATEV-IT",
      en: "MedTech, Industrial Electronics, Power Grids, Tax/Accounting SaaS",
      tr: "Tıp Teknolojisi, Endüstriyel Elektronik, Enerji Şebekeleri, Finans Yazılımı",
    },
    summary: {
      de: "Bayerische IG-Metall-Gehälter in MedTech, Antriebstechnik und Enterprise-Software bei rund 40 % niedrigerer Miete als München.",
      en: "Bavarian IG Metall pay bands in MedTech and power engineering at ~40% lower rent than Munich.",
      tr: "Münih'ten yaklaşık %40 daha düşük kirayla Bavyera IG Metall maaş seviyesi; tıp teknolojisi ve enerji üssü.",
    },
    featuredRoleSlugs: ["medizintechnik-ingenieur", "elektrotechnik-ingenieur", "accounting-tax"],
  },
  {
    slug: "hannover",
    country: "DE",
    name: { de: "Hannover", en: "Hanover", tr: "Hannover" },
    region: "Niedersachsen",
    salaryFactor: 0.99,
    rentWarmMonthly: 890,
    livingOtherMonthly: 810,
    topSectors: {
      de: "Rückversicherung, Industrie & Mobilität, Messewirtschaft, Energiewende",
      en: "Reinsurance, Mobility & Industry, Trade Fairs, Green Energy",
      tr: "Reasürans, Endüstri & Mobilite, Fuarcılık, Yeşil Enerji",
    },
    summary: {
      de: "Solide Konzern- und Tarifgehälter bei entspanntem Wohnungsmarkt und optimaler ICE-Anbindung in alle Richtungen.",
      en: "Strong corporate and tariff salaries paired with affordable housing and central high-speed rail links.",
      tr: "Güçlü kurumsal ve sendikal maaşları uygun kira ve merkezi hızlı tren bağlantısıyla birleştirir.",
    },
    featuredRoleSlugs: ["versicherung-aktuar", "wirtschaftsingenieur", "event-messe-projektmanager"],
  },
  {
    slug: "leipzig",
    country: "DE",
    name: { de: "Leipzig", en: "Leipzig", tr: "Leipzig" },
    region: "Sachsen",
    salaryFactor: 0.91,
    rentWarmMonthly: 780,
    livingOtherMonthly: 780,
    topSectors: {
      de: "Logistik-Drehkreuz, E-Mobility-Werke, IT-Nearshoring, Energiehandel",
      en: "Logistics Hub, EV Manufacturing, IT Delivery, Energy Trading",
      tr: "Hava Lojistiği, Elektrikli Araç Üretimi, BT Merkezleri, Enerji Ticareti",
    },
    summary: {
      de: "Dynamisch wachsender Tech-, Energiehandels- und Industriestandort – besonders stark für Remote-Engineers mit DACH-Gehalt.",
      en: "Fast-growing tech, energy-trading, and EV hub — exceptional purchasing power, especially for remote roles.",
      tr: "Hızla büyüyen teknoloji, enerji ticareti ve otomotiv üretim merkezi; özellikle uzaktan çalışanlar için yüksek alım gücü.",
    },
    featuredRoleSlugs: ["devops-platform-engineer", "supply-chain-ops", "fahrzeugtechnik-automotive"],
  },
  {
    slug: "graz",
    country: "AT",
    name: { de: "Graz", en: "Graz", tr: "Graz" },
    region: "Steiermark, Österreich",
    salaryFactor: 0.93,
    rentWarmMonthly: 830,
    livingOtherMonthly: 810,
    topSectors: {
      de: "Antriebs- & Fahrzeugentwicklung, Halbleiter, Green Tech, TU-Forschung",
      en: "Powertrain & Mobility R&D, Semiconductors, Green Tech, University R&D",
      tr: "Otomotiv Ar-Ge, Yarı İletkenler, Yeşil Teknoloji, Üniversite Araştırmaları",
    },
    summary: {
      de: "Österreichs Engineering- & Mobilitäts-Cluster mit starker Forschungslandschaft, 14 Monatsgehältern und moderaten Kosten.",
      en: "Austria's engineering and semiconductor R&D hub offering 14 salaries and low cost of living.",
      tr: "Avusturya'nın mühendislik ve yarı iletken Ar-Ge merkezi; 14 maaş avantajı ve makul yaşam maliyeti.",
    },
    featuredRoleSlugs: ["embedded-engineer", "fahrzeugtechnik-automotive", "wissenschaftlicher-mitarbeiter-promotion"],
  },
  {
    slug: "linz",
    country: "AT",
    name: { de: "Linz", en: "Linz", tr: "Linz" },
    region: "Oberösterreich",
    salaryFactor: 0.96,
    rentWarmMonthly: 860,
    livingOtherMonthly: 820,
    topSectors: {
      de: "Industrie-Automatisierung, KI (JKU), Werkstofftechnik, Cloud-Observability",
      en: "Industrial Automation, AI (JKU), Materials Tech, Cloud Observability",
      tr: "Endüstriyel Otomasyon, Yapay Zeka (JKU), Malzeme Teknolojisi, Bulut Yazılım",
    },
    summary: {
      de: "Starkes oberösterreichisches Industrie- und KI-Zentrum (JKU Linz) mit hoher Dichte an Weltmarktführern und sehr guter Sparquote.",
      en: "Upper Austria's industrial automation and AI stronghold (JKU) with global hidden champions and strong net savings.",
      tr: "Yukarı Avusturya'nın endüstriyel otomasyon ve yapay zeka üssü (JKU); küresel sanayi liderleri ve yüksek tasarruf oranı.",
    },
    featuredRoleSlugs: ["mechatronik-robotik-ingenieur", "ai-engineer-llm", "qualitaetsmanagement-qm"],
  },
];

export function getDachCityBySlug(slug: string): DachCityProfile | undefined {
  return DACH_CITIES.find((c) => c.slug === slug);
}
