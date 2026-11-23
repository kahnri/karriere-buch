import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const rawTitle =
    searchParams.get("title") || "KarriereBuch — Career OS für das KI-Zeitalter";
  const rawSubtitle =
    searchParams.get("subtitle") ||
    "Aufgaben-basiertes KI-Röntgen, 90-Tage-Pläne & DACH-Gehaltsbenchmarks";
  const rawBadge = searchParams.get("badge") || "REPORT 2026";
  const rawEcts = searchParams.get("ects") || "50 BERUFE";
  const rawCountry = searchParams.get("country") || "DACH";

  const title = rawTitle.slice(0, 88);
  const subtitle = rawSubtitle.slice(0, 140);
  const badge = rawBadge.slice(0, 32).toUpperCase();
  const metric = rawEcts.slice(0, 28);
  const region = rawCountry.slice(0, 24);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          backgroundColor: "#FAF9F6",
          color: "#141413",
          fontFamily: "sans-serif",
          borderTop: "6px solid #D92D20",
        }}
      >
        {/* Top Wordmark + Quiet Category Label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingBottom: "24px",
            borderBottom: "1px solid #E5E2DC",
          }}
        >
          <div style={{ display: "flex", fontSize: "28px", fontWeight: 700, letterSpacing: "-0.5px" }}>
            <span>Karriere</span>
            <span style={{ color: "#D92D20" }}>Buch</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "16px",
              fontWeight: 600,
              letterSpacing: "2px",
              color: "#78716C",
            }}
          >
            {badge}
          </div>
        </div>

        {/* Center Editorial Headline & Subtitle */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1020px",
          }}
        >
          <div
            style={{
              fontSize: title.length > 52 ? "48px" : "58px",
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: "-1.2px",
              color: "#141413",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 400,
              lineHeight: 1.4,
              color: "#57534E",
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom Hairline Metadata Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid #E5E2DC",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
            <div
              style={{
                display: "flex",
                fontSize: "20px",
                fontWeight: 600,
                color: "#D92D20",
              }}
            >
              {metric}
            </div>
            <div style={{ display: "flex", fontSize: "20px", color: "#A8A29E" }}>·</div>
            <div
              style={{
                display: "flex",
                fontSize: "20px",
                fontWeight: 500,
                color: "#57534E",
              }}
            >
              {region}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "19px",
              fontWeight: 500,
              color: "#78716C",
            }}
          >
            karrierebuch.app
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
