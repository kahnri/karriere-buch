"use client";

import type { StructuredCvDraft } from "@/app/api/cv-builder/route";

function esc(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function downloadStructuredCvPdf(params: {
  cv: StructuredCvDraft;
  email?: string;
  portfolioUrl?: string;
}) {
  if (typeof window === "undefined") return;
  const { cv, email, portfolioUrl } = params;
  const isEn = cv.cvLang === "en";

  const html = `<!doctype html>
<html lang="${cv.cvLang}">
<head>
  <meta charset="utf-8" />
  <title>${esc(cv.fullName)} — ${isEn ? "CV" : "Lebenslauf"}</title>
  <style>
    @page { size: A4; margin: 16mm 18mm; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif;
      color: #141413;
      font-size: 9.6pt;
      line-height: 1.45;
      margin: 0;
    }
    header {
      border-bottom: 1.5px solid #141413;
      padding-bottom: 8pt;
      margin-bottom: 12pt;
    }
    h1 {
      font-size: 18pt;
      font-weight: 700;
      margin: 0 0 2pt 0;
      letter-spacing: -0.02em;
    }
    .headline {
      font-size: 10.5pt;
      font-weight: 600;
      color: #D92D20;
      margin-bottom: 4pt;
    }
    .contact {
      font-size: 8.8pt;
      color: #57534e;
    }
    section { margin-bottom: 11pt; }
    h2 {
      font-size: 8.5pt;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #57534e;
      border-bottom: 1px solid #e7e5e4;
      padding-bottom: 2.5pt;
      margin: 0 0 6pt 0;
    }
    .exp { margin-bottom: 8pt; }
    .exp-head {
      display: flex;
      justify-content: space-between;
      font-weight: 600;
      font-size: 9.8pt;
    }
    .exp-period { color: #57534e; font-weight: 400; font-size: 9pt; }
    ul { margin: 3pt 0 0 14pt; padding: 0; }
    li { margin-bottom: 2.5pt; }
    .tags { font-size: 9.2pt; }
  </style>
</head>
<body>
  <header>
    <h1>${esc(cv.fullName)}</h1>
    <div class="headline">${esc(cv.targetHeadline)}</div>
    <div class="contact">
      ${esc(cv.locationLine)}${email ? ` · ${esc(email)}` : ""}${
    portfolioUrl ? ` · ${esc(portfolioUrl)}` : ""
  }
    </div>
  </header>

  <section>
    <h2>${isEn ? "Profile Summary" : "Kurzprofil"}</h2>
    <div>${esc(cv.executiveSummary)}</div>
  </section>

  <section>
    <h2>${isEn ? "Professional Experience" : "Berufserfahrung & Praxis"}</h2>
    ${cv.experiences
      .map(
        (exp) => `
      <div class="exp">
        <div class="exp-head">
          <span>${esc(exp.role)}${exp.company ? ` · ${esc(exp.company)}` : ""}</span>
          <span class="exp-period">${esc(exp.period)}</span>
        </div>
        <ul>
          ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
      </div>`,
      )
      .join("")}
  </section>

  ${
    cv.aiLeverageProof.length > 0
      ? `<section>
          <h2>${isEn ? "Verified AI & Workflow Deliverables (Proof-of-Work)" : "Dokumentierte Praxis-Nachweise (Proof-of-Work)"}</h2>
          <ul>${cv.aiLeverageProof.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </section>`
      : ""
  }

  ${
    cv.education.length > 0
      ? `<section>
          <h2>${isEn ? "Education" : "Ausbildung & Studium"}</h2>
          ${cv.education
            .map(
              (ed) =>
                `<div class="exp-head"><span>${esc(ed.degree)}${
                  ed.institution ? ` — ${esc(ed.institution)}` : ""
                }</span><span class="exp-period">${esc(ed.year)}</span></div>`,
            )
            .join("")}
        </section>`
      : ""
  }

  <section>
    <h2>${isEn ? "Core Competencies & Languages" : "Kernkompetenzen & Sprachen"}</h2>
    <div class="tags"><strong>Skills:</strong> ${cv.coreSkills.map(esc).join(" · ")}</div>
    <div class="tags" style="margin-top:3pt;"><strong>${
      isEn ? "Languages" : "Sprachen"
    }:</strong> ${cv.languages.map(esc).join(" · ")}</div>
  </section>

  <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 250); };</script>
</body>
</html>`;

  const win = window.open("", "_blank", "noopener,noreferrer,width=860,height=1020");
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}
