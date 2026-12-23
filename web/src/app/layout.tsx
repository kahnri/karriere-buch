import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KarriereBuch — Under Construction",
  description: "Diese Seite befindet sich im Aufbau. / This site is under construction. / Bu sayfa yapım aşamasındadır. / Ce site est en cours de construction.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full bg-[#FAF9F6] text-[#141413] dark:bg-[#10100F] dark:text-[#F2F1ED] font-sans">
        {children}
      </body>
    </html>
  );
}
