import type { AiCareerRole, HubLocale } from "@/data/ai_career_roles";
import { pickText } from "@/data/ai_career_roles";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const IMPACT_STYLES: Record<string, { border: string; text: string; bg: string }> = {
  Kritisch: { border: "#D92D20", text: "#B42318", bg: "#FEF3F2" },
  Hoch: { border: "#D6D3D1", text: "#141413", bg: "#F5F5F4" },
  Chance: { border: "#D6D3D1", text: "#141413", bg: "#F5F5F4" },
};

const EMAIL_COPY: Record<
  HubLocale,
  {
    kicker: string;
    welcomeIntro: string;
    weeklyIntro: string;
    actionLabel: string;
    ctaLabel: string;
    salaryLabel: string;
    riskLabel: string;
    footerNote: string;
    unsubscribeLabel: string;
  }
> = {
  de: {
    kicker: "KARRIEREBUCH · WOCHEN-RADAR",
    welcomeIntro:
      "Willkommen beim ruhigen DACH AI-Karriere-Briefing. Jede Woche drei kuratierte Markt-Signale und je eine konkrete 15-Minuten-Übung für deine Rolle.",
    weeklyIntro:
      "Dein wöchentliches Briefing für die DACH-Arbeitswelt: welche KI-Shifts diese Woche konkret relevant sind und was du in 15 Minuten testen kannst.",
    actionLabel: "15-Minuten-Übung",
    ctaLabel: "90-Tage-Roadmap öffnen",
    salaryLabel: "AI-Ready Gehaltsband",
    riskLabel: "Basis-Automatisierung",
    footerNote:
      "Du erhältst dieses Briefing, weil du den wöchentlichen KI-Karriere-Radar auf karrierebuch.app abonniert hast.",
    unsubscribeLabel: "Mit 1 Klick abbestellen",
  },
  en: {
    kicker: "KARRIEREBUCH · WEEKLY RADAR",
    welcomeIntro:
      "Welcome to your calm DACH AI career briefing. Each week brings three curated market signals and one concrete 15-minute move for your role.",
    weeklyIntro:
      "Your weekly briefing for the DACH market: which AI shifts matter for your role this week and what you can test in 15 minutes.",
    actionLabel: "15-Minute Move",
    ctaLabel: "Open 90-Day Roadmap",
    salaryLabel: "AI-Ready Compensation",
    riskLabel: "Baseline Automation",
    footerNote:
      "You are receiving this briefing because you subscribed to the weekly AI Career Radar on karrierebuch.app.",
    unsubscribeLabel: "Unsubscribe in 1 click",
  },
  tr: {
    kicker: "KARRIEREBUCH · HAFTALIK RADAR",
    welcomeIntro:
      "Sakin DACH AI Kariyer Bültenine hoş geldin. Her hafta rolün için 3 seçili piyasa sinyali ve somut birer 15 dakikalık pratik adım alırsın.",
    weeklyIntro:
      "Bu haftaki DACH kariyer brifingin: rolünü doğrudan etkileyen AI gelişmeleri ve 15 dakikada test edebileceğin somut adımlar.",
    actionLabel: "15 Dakikalık Adım",
    ctaLabel: "90 Günlük Yol Haritasını Aç",
    salaryLabel: "AI-Ready Maaş Bandı",
    riskLabel: "Temel Otomasyon",
    footerNote:
      "Bu brifingi karrierebuch.app üzerinden haftalık AI Kariyer Radarına abone olduğun için alıyorsun.",
    unsubscribeLabel: "Tek tıkla abonelikten çık",
  },
};

export function buildRadarEmailSubject(params: {
  role: AiCareerRole;
  locale: HubLocale;
  isWelcome?: boolean;
}): string {
  const roleTitle = pickText(params.role.title, params.locale);
  if (params.locale === "en") {
    return params.isWelcome
      ? `Welcome to Career Radar: ${roleTitle} (First Briefing)`
      : `Weekly AI Career Radar · ${roleTitle}`;
  }
  if (params.locale === "tr") {
    return params.isWelcome
      ? `Kariyer Radarına Hoş Geldin: ${roleTitle} (İlk Brifing)`
      : `Haftalık AI Kariyer Radarı · ${roleTitle}`;
  }
  return params.isWelcome
    ? `Willkommen im Karriere-Radar: ${roleTitle} (Erstes Briefing)`
    : `Wöchentlicher AI-Karriere-Radar · ${roleTitle}`;
}

export function buildRadarEmailHtml(params: {
  role: AiCareerRole;
  locale: HubLocale;
  isWelcome?: boolean;
  unsubscribeUrl: string;
  baseUrl?: string;
}): string {
  const copy = EMAIL_COPY[params.locale] || EMAIL_COPY.de;
  const roleTitle = escapeHtml(pickText(params.role.title, params.locale));
  const summary = escapeHtml(pickText(params.role.shortSummary, params.locale));
  const cleanBase = (params.baseUrl || "https://www.karrierebuch.app").replace(/\/+$/, "");
  const hubUrl = `${cleanBase}/hub?role=${encodeURIComponent(params.role.slug)}`;

  const signalsHtml = params.role.weeklyRadar
    .map((item) => {
      const style = IMPACT_STYLES[item.impactLevel] || IMPACT_STYLES.Hoch;
      const title = escapeHtml(pickText(item.title, params.locale));
      const itemSummary = escapeHtml(pickText(item.summary, params.locale));
      const action = escapeHtml(pickText(item.action15Min, params.locale));
      const tag = escapeHtml(item.tag);
      const weekLabel = escapeHtml(item.weekLabel);
      const impact = escapeHtml(item.impactLevel);

      return `
        <tr>
          <td style="padding: 20px 0; border-top: 1px solid #E7E5E4;">
            <div style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: #78716C; margin-bottom: 8px;">
              <span style="display:inline-block; padding: 2px 7px; border: 1px solid ${style.border}; background: ${style.bg}; color: ${style.text}; font-weight: 600; margin-right: 8px;">${impact}</span>
              <span>${weekLabel} · ${tag}</span>
            </div>
            <h2 style="margin: 0 0 8px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 20px; line-height: 1.3; font-weight: 500; color: #141413;">
              ${title}
            </h2>
            <p style="margin: 0 0 12px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 1.6; color: #44403C;">
              ${itemSummary}
            </p>
            <div style="background: #FAF9F6; border-left: 2px solid #D92D20; padding: 10px 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; line-height: 1.5; color: #141413;">
              <strong style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #D92D20; display: block; margin-bottom: 3px;">
                ${escapeHtml(copy.actionLabel)}
              </strong>
              ${action}
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="${escapeHtml(params.locale)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${roleTitle} · Karrierebuch</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF9F6; color: #141413;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #FAF9F6; padding: 28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #FFFFFF; border: 1px solid #E7E5E4;">
          <tr>
            <td style="height: 3px; background-color: #D92D20; font-size: 0; line-height: 0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding: 32px 32px 20px 32px;">
              <div style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #78716C; margin-bottom: 12px;">
                ${escapeHtml(copy.kicker)} · ${escapeHtml(params.role.badge)}
              </div>
              <h1 style="margin: 0 0 12px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 28px; line-height: 1.2; font-weight: 500; color: #141413;">
                ${roleTitle}
              </h1>
              <p style="margin: 0 0 18px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 1.6; color: #44403C;">
                ${escapeHtml(params.isWelcome ? copy.welcomeIntro : copy.weeklyIntro)}
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #E7E5E4; background: #FAF9F6; margin-bottom: 6px;">
                <tr>
                  <td style="padding: 12px 16px; border-right: 1px solid #E7E5E4; width: 55%;">
                    <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: #78716C;">${escapeHtml(copy.salaryLabel)}</div>
                    <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 17px; color: #141413; margin-top: 2px;">${escapeHtml(params.role.dachSalaryAiReady)} <span style="font-family: ui-monospace, monospace; font-size: 12px; color: #D92D20;">(${escapeHtml(params.role.salaryUpliftPct)})</span></div>
                  </td>
                  <td style="padding: 12px 16px; width: 45%;">
                    <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: #78716C;">${escapeHtml(copy.riskLabel)}</div>
                    <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 16px; color: #141413; margin-top: 2px;">${params.role.baseAutomationRisk}%</div>
                  </td>
                </tr>
              </table>
              <p style="margin: 10px 0 0 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; line-height: 1.5; color: #57534E;">
                ${summary}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 0 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                ${signalsHtml}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 32px 32px 32px; border-top: 1px solid #E7E5E4;">
              <a href="${escapeHtml(hubUrl)}" style="display: inline-block; background-color: #141413; color: #FAF9F6; text-decoration: none; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; font-weight: 500; padding: 12px 22px;">
                ${escapeHtml(copy.ctaLabel)} &rarr;
              </a>
            </td>
          </tr>
        </table>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 620px; margin-top: 16px;">
          <tr>
            <td style="padding: 0 8px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; line-height: 1.6; color: #78716C; text-align: center;">
              ${escapeHtml(copy.footerNote)}<br />
              <a href="${escapeHtml(params.unsubscribeUrl)}" style="color: #141413; text-decoration: underline;">
                ${escapeHtml(copy.unsubscribeLabel)}
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
