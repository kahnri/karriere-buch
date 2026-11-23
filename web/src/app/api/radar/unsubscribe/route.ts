import { NextRequest } from "next/server";
import {
  removeRadarSubscriber,
  verifyUnsubscribeToken,
} from "@/lib/hubStorage";

export const runtime = "nodejs";

function renderPage(params: {
  title: string;
  body: string;
  status: number;
}): Response {
  const html = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${params.title} · Karrierebuch</title>
</head>
<body style="margin:0;padding:48px 16px;background:#FAF9F6;color:#141413;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <main style="max-width:520px;margin:0 auto;background:#FFFFFF;border:1px solid #E7E5E4;padding:32px;">
    <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#78716C;margin-bottom:10px;">
      KARRIEREBUCH · WOCHEN-RADAR
    </div>
    <h1 style="margin:0 0 12px 0;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:500;">
      ${params.title}
    </h1>
    <p style="margin:0 0 24px 0;font-size:15px;line-height:1.6;color:#44403C;">
      ${params.body}
    </p>
    <a href="/hub" style="display:inline-block;padding:10px 18px;background:#141413;color:#FAF9F6;text-decoration:none;font-size:14px;font-weight:500;">
      Zurück zum Hub &rarr;
    </a>
  </main>
</body>
</html>`;

  return new Response(html, {
    status: params.status,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const email = (searchParams.get("email") || "").trim().toLowerCase();
  const token = (searchParams.get("token") || "").trim();

  if (!email || !token || !verifyUnsubscribeToken(email, token)) {
    return renderPage({
      title: "Ungültiger Abmelde-Link",
      body: "Dieser Abmelde-Link ist ungültig oder abgelaufen. Du kannst dein Abonnement direkt über deinen neuesten Newsletter-Link beenden.",
      status: 400,
    });
  }

  await removeRadarSubscriber(email);

  return renderPage({
    title: "Abmeldung bestätigt",
    body: "Deine E-Mail-Adresse wurde aus dem wöchentlichen KI-Karriere-Radar entfernt. Du erhältst keine weiteren Briefings.",
    status: 200,
  });
}
