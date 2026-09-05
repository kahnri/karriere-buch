import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KarriereBuch - KI-Curriculum- & Karriere-Navigator",
  description: "KI-gestützte Modulhandbuch- und Karriereplanung für Bologna- und ECTS-Hochschulen.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F8F6F0] text-[#121212] font-sans">
        {children}
      </body>
    </html>
  );
}
