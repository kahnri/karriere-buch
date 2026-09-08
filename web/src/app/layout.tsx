import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://karrierebuch.app"),
  title: {
    default: "KarriereBuch - KI-Curriculum- & Karriere-Navigator | FH Dortmund",
    template: "%s | KarriereBuch",
  },
  description:
    "Interaktiver Modulhandbuch- und Studienverlaufsplan-Navigator für Wirtschaftsinformatik an der FH Dortmund. KI-gestützte Voraussetzungsketten, ECTS-Rechner, Wahlpflichtkataloge A & B sowie DACH-Karriereoptimierung.",
  keywords: [
    "FH Dortmund",
    "Wirtschaftsinformatik",
    "Modulhandbuch",
    "Studienverlaufsplan",
    "FH Dortmund Wirtschaftsinformatik Modulhandbuch",
    "Bologna ECTS Rechner",
    "Wahlpflichtkatalog",
    "Informatik Studium Dortmund",
    "DACH IT Gehälter",
    "Karriereplaner Hochschule",
    "Curriculum Graph",
  ],
  authors: [{ name: "KarriereBuch Team" }],
  creator: "KarriereBuch",
  publisher: "KarriereBuch",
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
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://karrierebuch.app",
    title: "KarriereBuch - KI-Curriculum- & Karriere-Navigator",
    description:
      "Plane dein Studium strategisch: Interaktiver Studienverlaufsplan, ECTS-Rechner und KI-Karriererouten für Wirtschaftsinformatik an der FH Dortmund.",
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
    card: "summary",
    title: "KarriereBuch - KI-Curriculum- & Karriere-Navigator",
    description:
      "Interaktiver Studienverlaufsplan, Modulhandbuch-Prüfung und KI-Karriereoptimierung für FH Dortmund.",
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
      url: "https://karrierebuch.app",
      applicationCategory: "EducationalApplication",
      operatingSystem: "All",
      inLanguage: ["de", "tr", "en"],
      description:
        "KI-gestützter Studienverlaufsplan- und Karriere-Navigator für Studierende der Wirtschaftsinformatik an der FH Dortmund.",
      offers: [
        {
          "@type": "Offer",
          name: "Kostenlos",
          price: "0",
          priceCurrency: "EUR",
        },
        {
          "@type": "Offer",
          name: "Karriere-Report",
          price: "19",
          priceCurrency: "EUR",
        },
        {
          "@type": "Offer",
          name: "Semester-Pass",
          price: "29",
          priceCurrency: "EUR",
        },
        {
          "@type": "Offer",
          name: "Master-Hunter",
          price: "49",
          priceCurrency: "EUR",
        },
      ],
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://karrierebuch.app/#org",
      name: "KarriereBuch Educational Technologies",
      url: "https://karrierebuch.app",
      logo: "https://karrierebuch.app/logo.png",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script src="https://accounts.google.com/gsi/client" async defer></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8F6F0] text-[#121212] dark:bg-[#0F0F0F] dark:text-[#F5F5F5] font-sans transition-colors">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
