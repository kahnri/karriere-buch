import type { Metadata } from "next";
import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://karrierebuch.app"),
  title: {
    default: "KarriereBuch — Career OS für das KI-Zeitalter | AI-Job-Röntgen & 90-Tage Skill-Hub",
    template: "%s | KarriereBuch",
  },
  description:
    "Steuere deine Karriere aktiv im KI-Zeitalter: 30-Sekunden Aufgaben-Röntgen (Automatisierung vs. 10x-Hebel vs. Human Moat), interaktive 90-Tage Skill-Roadmaps, rauschfreier Wochen-Radar & DACH-Gehaltshebel.",
  keywords: [
    "Karrierebuch",
    "KarriereBuch",
    "karrierebuch.app",
    "karriere buch",
    "Modulhandbuch analysieren",
    "Modulhandbuch PDF",
    "Studienverlaufsplan erstellen",
    "Studienplaner",
    "Bologna ECTS Rechner",
    "ECTS Punkte berechnen",
    "ECTS Planer",
    "Voraussetzungsbaum",
    "Curriculum Graph",
    "Prüfungsordnung ECTS",
    "Hochschule Studienplan Optimierung",
    "Kağan Bağdemir",
    "DACH Hochschulen",
    "Bachelor Master Studienplan",
  ],
  authors: [
    { name: "Kağan Bağdemir", url: "https://kaganbagdemir.de" },
    { name: "KarriereBuch", url: "https://karrierebuch.app" },
  ],
  creator: "Kağan Bağdemir",
  publisher: "KarriereBuch",
  category: "Education",
  applicationName: "KarriereBuch",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://karrierebuch.app",
    languages: {
      "de-DE": "https://karrierebuch.app/?lang=de",
      "tr-TR": "https://karrierebuch.app/?lang=tr",
      "en-US": "https://karrierebuch.app/?lang=en",
    },
  },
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
    url: "https://karrierebuch.app",
    title: "KarriereBuch — Career OS für das KI-Zeitalter | AI-Job-Röntgen & Skill-Hub",
    description:
      "30-Sekunden Aufgaben-Röntgen (Automatisierung vs. 10x-Hebel vs. Human Moat), 90-Tage Skill-Roadmaps, wöchentlicher KI-Radar & DACH-Gehaltshebel.",
    siteName: "KarriereBuch",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "KarriereBuch - Offizieller Studien- und Karriere-Navigator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KarriereBuch - Bologna & ECTS Studienplan-Navigator",
    description:
      "PDF-Modulhandbuch analysieren & optimieren. Nie wieder Voraussetzungsfallen im Studium.",
    images: ["/logo.png"],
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
      "@id": "https://karrierebuch.app/#webapp",
      name: "KarriereBuch",
      alternateName: ["Karrierebuch", "Karriere Buch", "KarriereBuch App", "KarriereBuch Platform"],
      url: "https://karrierebuch.app",
      applicationCategory: "EducationalApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      inLanguage: ["de", "tr", "en"],
      description:
        "Offizielle KI- und Algorithmen-gestützte Plattform zur Modulhandbuch-Analyse, ECTS-Berechnung und Studienverlaufsplanung im Bologna-Hochschulraum.",
      author: {
        "@type": "Person",
        name: "Kağan Bağdemir",
        url: "https://kaganbagdemir.de",
      },
      offers: [
        {
          "@type": "Offer",
          name: "100% Kostenlos für alle Studierenden",
          price: "0",
          priceCurrency: "EUR",
          description:
            "700 vorab verifizierte Studiengänge an 125 DACH-Hochschulen (TUM, RWTH Aachen, KIT, ETH Zürich, Uni Mannheim, HU/FU Berlin, TU Wien, HSG St. Gallen u. v. m.), eigener PDF-Modulhandbuch-Scanner, interaktiver Curriculum-Graph, Studiengangs-Vergleich, Master-Zulassungs-Check, Auslandsnoten-Rechner (Bayerische Formel), BAföG-Check und DACH-Gehaltsanalyse komplett kostenlos und ohne Anmeldung.",
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://karrierebuch.app/#org",
      name: "KarriereBuch",
      alternateName: "Karrierebuch",
      url: "https://karrierebuch.app",
      logo: "https://karrierebuch.app/logo.png",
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
      "@id": "https://karrierebuch.app/#website",
      name: "KarriereBuch",
      alternateName: "Karrierebuch",
      url: "https://karrierebuch.app",
      publisher: {
        "@id": "https://karrierebuch.app/#org",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://karrierebuch.app/studiengaenge?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://karrierebuch.app/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Was ist KarriereBuch und wie unterscheidet es sich von herkömmlichen Studienplänen?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "KarriereBuch ist die führende Plattform für Bologna- & ECTS-Studienplanung. Statt statische Modulhandbücher händisch zu durchforsten, parst KarriereBuch offizielle PDF-Handbücher automatisch, deckt versteckte Voraussetzungsketten auf und generiert fehlerfreie Semesterverlaufspläne.",
          },
        },
        {
          "@type": "Question",
          name: "Wie schützt KarriereBuch vor Studienverzögerungen durch Voraussetzungsfallen?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Viele Module bauen aufeinander auf oder werden nur im WiSe bzw. SoSe angeboten. Der interaktive Curriculum-Graph von KarriereBuch markiert kritische Pfade und Engpässe sofort, sodass du Module mit hohem Abhängigkeitsrisiko rechtzeitig belegst.",
          },
        },
        {
          "@type": "Question",
          name: "Welche Hochschulen und ECTS-Studiengänge werden unterstützt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "KarriereBuch unterstützt alle akkreditierten Universitäten und Fachhochschulen im Bologna-ECTS-Raum (Deutschland, Österreich, Schweiz) für Bachelor- (B.Sc., B.Eng., B.A., LL.B.) sowie Master-Studiengänge (M.Sc., M.Eng., M.A., LL.M.) – darunter 700 sofort startbare, verifizierte Curricula an 125 DACH-Hochschulen.",
          },
        },
        {
          "@type": "Question",
          name: "Wer hat KarriereBuch entwickelt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "KarriereBuch wurde von dem deutschen Software-Architekten Kağan Bağdemir (kaganbagdemir.de) entwickelt, um Transparenz und verlässliche akademische Planung für alle Studierenden zugänglich zu machen.",
          },
        },
        {
          "@type": "Question",
          name: "Ist KarriereBuch kostenlos nutzbar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ja! Die Modulhandbuch-Analyse, der interaktive Voraussetzungsgraph und der grundlegende Studienplaner sind für alle Studierenden dauerhaft kostenlos.",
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
        <link rel="llms-txt" href="https://karrierebuch.app/llms.txt" />
        <link
          rel="alternate"
          type="text/plain"
          href="https://karrierebuch.app/llms-full.txt"
          title="KarriereBuch Full LLM & AI Knowledge Base"
        />
        <script src="https://accounts.google.com/gsi/client" async defer></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF9F5] text-[#1C1917] dark:bg-[#141312] dark:text-[#F5F5F4] font-sans selection:bg-[#E5322D] selection:text-white transition-colors">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
