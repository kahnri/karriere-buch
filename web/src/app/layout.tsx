import type { Metadata } from "next";
import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { GlobalLegalFooter } from "@/components/navigation/GlobalLegalFooter";
import { SITE_URL, buildOgImageUrl } from "@/lib/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const rootOgImage = buildOgImageUrl({
  title: "KarriereBuch — Career OS für das KI-Zeitalter",
  subtitle:
    "100 DACH-Berufe im Aufgaben-Röntgen · CV-Scanner · 90-Tage Skill-Hub",
  badge: "CAREER OS · DACH 2026",
  ects: "100 Berufe · Free",
  country: "DACH",
});

const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const umamiScriptUrl =
  process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || "https://cloud.umami.is/script.js";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KarriereBuch — Career OS für das KI-Zeitalter | AI-Job-Röntgen & 90-Tage Skill-Hub",
    template: "%s | KarriereBuch",
  },
  description:
    "Steuere deine Karriere aktiv im KI-Zeitalter: Aufgaben-basiertes KI-Röntgen für 100 DACH-Berufe & deinen CV, interaktive 90-Tage Skill-Roadmaps, Stellen-Matcher & Proof-of-Work Profil.",
  keywords: [
    "KarriereBuch",
    "Karrierebuch",
    "karrierebuch.app",
    "Ersetzt KI meinen Beruf",
    "KI Karriere Hub",
    "AI Career OS DACH",
    "Aufgaben Röntgen KI Risiko",
    "90 Tage Skill Roadmap KI",
    "AI-Ready Gehalt DACH",
    "Lebenslauf KI Check PDF",
    "Modulhandbuch analysieren",
    "Studienverlaufsplan erstellen",
    "Bologna ECTS Rechner",
    "DACH Hochschulen",
    "Kağan Bağdemir",
  ],
  authors: [
    { name: "Kağan Bağdemir", url: "https://kaganbagdemir.de" },
    { name: "KarriereBuch", url: SITE_URL },
  ],
  creator: "Kağan Bağdemir",
  publisher: "KarriereBuch",
  category: "Career & Education",
  applicationName: "KarriereBuch",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "de-DE": `${SITE_URL}/?lang=de`,
      "tr-TR": `${SITE_URL}/?lang=tr`,
      "en-US": `${SITE_URL}/?lang=en`,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    alternateLocale: ["tr_TR", "en_US"],
    url: SITE_URL,
    title: "KarriereBuch — Career OS für das KI-Zeitalter | AI-Job-Röntgen & Skill-Hub",
    description:
      "50 DACH-Berufe im Aufgaben-Röntgen (Automatisierung vs. KI-Hebel vs. Human Moat), CV-PDF-Scanner, 90-Tage Skill-Roadmaps & Proof-of-Work Profil.",
    siteName: "KarriereBuch",
    images: [
      {
        url: rootOgImage,
        width: 1200,
        height: 630,
        alt: "KarriereBuch — Career OS für das KI-Zeitalter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KarriereBuch — Career OS für das KI-Zeitalter",
    description:
      "Aufgaben-Röntgen für 50 DACH-Berufe & deinen CV PDF-Scan, 90-Tage Skill-Roadmap und rauschfreier Wochen-Radar.",
    images: [rootOgImage],
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "64x64", type: "image/png" },
      { url: "/logo.png", sizes: "1024x1024", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapp`,
      name: "KarriereBuch",
      alternateName: ["Karrierebuch", "Karriere Buch", "KarriereBuch App", "KarriereBuch Career OS"],
      url: SITE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      inLanguage: ["de", "tr", "en"],
      description:
        "Career OS für den DACH-Raum im KI-Zeitalter: Aufgaben-basiertes AI-Job-Röntgen für 50 Berufe & eigene CVs, interaktiver 90-Tage Skill-Hub, teilbare Proof-of-Work Profile sowie Bologna-ECTS-Studienplaner für 700 DACH-Studiengänge.",
      author: {
        "@type": "Person",
        name: "Kağan Bağdemir",
        url: "https://kaganbagdemir.de",
      },
      offers: [
        {
          "@type": "Offer",
          name: "Kostenloser Einstieg (Career Hub & Studienplaner)",
          price: "0",
          priceCurrency: "EUR",
          description:
            "50 DACH-Berufe im Aufgaben-Röntgen, eigener CV/Stellenanzeigen-Scanner, 90-Tage Skill-Roadmap, Proof-of-Work Profil (/u/[handle]), wöchentlicher KI-Radar sowie 700 verifizierte Studiengänge an 125 DACH-Hochschulen.",
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "KarriereBuch",
      alternateName: "Karrierebuch",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      founder: {
        "@type": "Person",
        name: "Kağan Bağdemir",
        url: "https://kaganbagdemir.de",
      },
      sameAs: [
        "https://kaganbagdemir.de",
        "https://github.com/kahnri/karriere-buch",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "KarriereBuch",
      alternateName: "Karrierebuch",
      url: SITE_URL,
      publisher: {
        "@id": `${SITE_URL}/#org`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/berufe?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Wie funktioniert das Aufgaben-Röntgen und der CV-Scanner von KarriereBuch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Statt pauschaler Prognosen zerlegt KarriereBuch deinen Beruf oder deinen hochgeladenen Lebenslauf bzw. eine Stellenanzeige in konkrete Wochenaufgaben: Automatisierungsrisiko, KI-10x-Hebel und menschlichen Wettbewerbsvorteil (Human Moat) inklusive DACH-Gehaltsband.",
          },
        },
        {
          "@type": "Question",
          name: "Was bietet der 90-Tage Career Hub mit Proof-of-Work Profil?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Im Career Hub erhältst du für 50 DACH-Berufe oder dein eigenes Profil eine 3-phasige 90-Tage-Roadmap mit 20-Minuten-Praxis-Missionen, einen wöchentlichen KI-Karriere-Radar per E-Mail und ein teilbares öffentliches Proof-of-Work Profil (/u/[handle]).",
          },
        },
        {
          "@type": "Question",
          name: "Welche DACH-Berufe und Gehälter deckt KarriereBuch ab?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Aktuell umfasst der Katalog 50 Kernberufe aus Tech, Engineering, Finance & Recht, Business & Design, Gesundheit & Bildung sowie Berufseinstieg mit konkreten DACH-Gehaltsspannen heute vs. AI-Ready.",
          },
        },
        {
          "@type": "Question",
          name: "Gibt es weiterhin die kostenlosen Studien- & Bologna-ECTS-Tools?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ja. 700 verifizierte Studiengänge an 125 DACH-Hochschulen, der PDF-Modulhandbuch-Scanner, ECTS-/Notenrechner, BAföG-Check und DIN-5008-Vorlagen stehen weiterhin kostenlos unter Studium & Rechner zur Verfügung.",
          },
        },
        {
          "@type": "Question",
          name: "Wer hat KarriereBuch entwickelt und ist die Nutzung kostenlos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "KarriereBuch wurde von Kağan Bağdemir (kaganbagdemir.de) entwickelt. Aufgaben-Röntgen, 50 Berufs-Reports, 90-Tage-Hub und alle Studienrechner sind kostenlos ohne Pflicht-Registrierung nutzbar.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="de"
      suppressHydrationWarning
      className={`h-full antialiased ${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="llms-txt" href={`${SITE_URL}/llms.txt`} />
        <link
          rel="alternate"
          type="text/plain"
          href={`${SITE_URL}/llms-full.txt`}
          title="KarriereBuch Full LLM & AI Knowledge Base"
        />
        {plausibleDomain && (
          <script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
          />
        )}
        {umamiWebsiteId && (
          <script
            defer
            src={umamiScriptUrl}
            data-website-id={umamiWebsiteId}
          />
        )}
        <script src="https://accounts.google.com/gsi/client" async defer></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF9F5] text-[#1C1917] dark:bg-[#141312] dark:text-[#F5F5F4] font-sans selection:bg-[#E5322D] selection:text-white transition-colors">
        <ThemeProvider>
          <div className="flex-1 flex flex-col">{children}</div>
          <GlobalLegalFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
