"use client";

import type { CoverLetterDraft } from "@/app/api/cover-letter/route";

function esc(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function downloadCoverLetterPdf(params: {
  draft: CoverLetterDraft;
  senderName?: string;
  senderEmail?: string;
  companyName?: string;
}) {
  if (typeof window === "undefined") return;
  const { draft, senderName, senderEmail, companyName } = params;
  const dateStr = new Date().toLocaleDateString(
    draft.language === "en" ? "en-GB" : "de-DE",
    { day: "2-digit", month: "long", year: "numeric" },
  );

  const html = `<!doctype html>
<html lang="${draft.language}">
<head>
  <meta charset="utf-8" />
  <title>${esc(draft.subjectLine)}</title>
  <style>
    @page { size: A4; margin: 24mm 22mm 22mm 25mm; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif;
      color: #141413;
      line-height: 1.6;
      font-size: 10.5pt;
      margin: 0;
    }
    .meta {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #d6d3d1;
      padding-bottom: 10pt;
      margin-bottom: 24pt;
      font-size: 9pt;
      color: #57534e;
    }
    .recipient {
      margin-bottom: 20pt;
      font-size: 10pt;
    }
    .date {
      text-align: right;
      font-size: 9.5pt;
      color: #57534e;
      margin-bottom: 18pt;
    }
    .subject {
      font-weight: 700;
      font-size: 11.5pt;
      margin-bottom: 16pt;
    }
    p { margin: 0 0 11pt 0; text-align: left; }
    .closing { margin-top: 18pt; white-space: pre-line; }
    .sig { margin-top: 24pt; font-weight: 600; }
    .ps {
      margin-top: 22pt;
      padding-top: 10pt;
      border-top: 1px solid #e7e5e4;
      font-size: 9.5pt;
      color: #44403c;
    }
  </style>
</head>
<body>
  <div class="meta">
    <div><strong>${esc(senderName || "Bewerber/in")}</strong>${senderEmail ? ` · ${esc(senderEmail)}` : ""}</div>
    <div>DIN 5008 · KarriereBuch</div>
  </div>
  ${companyName ? `<div class="recipient"><strong>${esc(companyName)}</strong></div>` : ""}
  <div class="date">${esc(dateStr)}</div>
  <div class="subject">${esc(draft.subjectLine)}</div>
  <p>${esc(draft.salutation)}</p>
  ${draft.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n")}
  <div class="closing">${esc(draft.closing)}</div>
  <div class="sig">${esc(senderName || "")}</div>
  ${draft.postScriptProof ? `<div class="ps">${esc(draft.postScriptProof)}</div>` : ""}
  <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 250); };</script>
</body>
</html>`;

  const win = window.open("", "_blank", "noopener,noreferrer,width=860,height=980");
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}
