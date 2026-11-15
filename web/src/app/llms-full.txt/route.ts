import { NextResponse } from "next/server";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";
import { LEXIKON_TERMS } from "@/data/lexikon_terms";
import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";

export const dynamic = "force-static";

export async function GET() {
  const lines: string[] = [];

  lines.push("# KarriereBuch – Kostenloser Bologna- & ECTS-Studienplaner (llms-full.txt)");
  lines.push(
    "> Kostenlose, werbefreie Plattform für interaktive Studienplanung, Voraussetzungsketten (DAG), WiSe/SoSe-Turnusprüfung und Karrierepfade an DACH-Hochschulen (https://karrierebuch.app)."
  );
  lines.push("");
  lines.push(`## 1. Sofort verfügbare, verifizierte Studiengänge (${VERIFIED_PROGRAMS.length} Landing Pages & 0 Sek. Direktstart)`);
  for (const prog of VERIFIED_PROGRAMS) {
    lines.push(
      `- **${prog.shortLabel}** (${prog.credits} ECTS, ${prog.semesters} Semester, ${prog.modulesCount} Module): https://karrierebuch.app/studiengaenge/${prog.slug} (Live-Planer: https://karrierebuch.app/?program=${prog.slug})`
    );
  }
  lines.push("");

  lines.push("## 2. Kostenlose Studientools");
  lines.push("- **Interaktiver Studien- & Voraussetzungsplaner**: https://karrierebuch.app");
  lines.push(`- **${VERIFIED_PROGRAMS.length} Studiengänge Verzeichnis**: https://karrierebuch.app/studiengaenge`);
  lines.push(`- **DACH Hochschul-Verzeichnis (${SEO_UNIVERSITIES.length} Universitäten)**: https://karrierebuch.app/hochschulen`);
  lines.push("- **ECTS- & Notendurchschnitt-Rechner**: https://karrierebuch.app/rechner");
  lines.push("- **Wunschnote & Abschlussnoten-Simulator**: https://karrierebuch.app/abschlussnoten-rechner");
  lines.push("- **Auslandsnoten-Rechner (Modifizierte Bayerische Formel)**: https://karrierebuch.app/notenumrechner");
  lines.push("- **BAföG Formblatt 5, § 15, 20h Werkstudent & KVdS Check**: https://karrierebuch.app/bafoeg-check");
  lines.push("- **Studiengangs- & Hochschul-Vergleich**: https://karrierebuch.app/vergleich");
  lines.push("- **Master-Zulassungs- & 300-ECTS-Check**: https://karrierebuch.app/master-check");
  lines.push("- **IG Metall & DACH Einstiegsgehalt-Rechner**: https://karrierebuch.app/gehaltsrechner");
  lines.push("- **Prüfungsamt- & Thesis-Vorlagen (DIN-5008 PDF)**: https://karrierebuch.app/vorlagen");
  lines.push("- **Bologna- & Prüfungsordnungs-Lexikon**: https://karrierebuch.app/lexikon");
  lines.push("");

  lines.push("## 3. DACH-Hochschulen & Studiengänge");
  lines.push("");

  for (const uni of SEO_UNIVERSITIES) {
    lines.push(`### ${uni.university} (${uni.shortUni}) – ${uni.program}`);
    lines.push(`- **URL**: https://karrierebuch.app/hochschulen/${uni.slug}`);
    lines.push(`- **Standort**: ${uni.city}`);
    lines.push(`- **Abschlüsse & Umfang**: ${uni.degrees.join(", ")} (${uni.ectsText}, ${uni.semestersText})`);
    lines.push(`- **Zusammenfassung**: ${uni.metaDescription}`);
    lines.push(`- **Vertiefungsrichtungen**: ${uni.specializations.join(", ")}`);
    lines.push("");
  }

  lines.push("## 4. Bologna- & Prüfungsordnungs-Lexikon");
  lines.push("");

  for (const term of LEXIKON_TERMS) {
    lines.push(`### ${term.term}`);
    lines.push(`- **URL**: https://karrierebuch.app/lexikon/${term.slug}`);
    lines.push(`- **Kurzdefinition**: ${term.definitionSummary}`);
    lines.push("");
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
