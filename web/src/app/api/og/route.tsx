import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const rawTitle =
    searchParams.get("title") || "KarriereBuch — DACH Studienverlaufsplan";
  const rawSubtitle =
    searchParams.get("subtitle") ||
    "Akkreditierte Curricula, ECTS-Rechner & Prüfungsordnungs-Checks";
  const rawBadge = searchParams.get("badge") || "VERIFIZIERT";
  const rawEcts = searchParams.get("ects") || "180 ECTS";
  const rawCountry = searchParams.get("country") || "DACH";

  const title = rawTitle.slice(0, 88);
  const subtitle = rawSubtitle.slice(0, 140);
  const badge = rawBadge.slice(0, 32).toUpperCase();
  const ects = rawEcts.slice(0, 24);
  const country = rawCountry.slice(0, 24);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #171412 0%, #231D1A 60%, #2F1918 100%)",
          color: "#FAF9F5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand + Badge Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                backgroundColor: "#E5322D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              K
            </div>
            <div style={{ display: "flex", fontSize: "28px", fontWeight: 900 }}>
              <span>Karriere</span>
              <span style={{ color: "#E5322D" }}>Buch</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: "rgba(229, 50, 45, 0.18)",
              border: "1px solid rgba(229, 50, 45, 0.55)",
              color: "#FF8985",
              fontSize: "18px",
              fontWeight: 800,
              letterSpacing: "1px",
            }}
          >
            {badge}
          </div>
        </div>

        {/* Center Headline & Subtitle */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1040px",
          }}
        >
          <div
            style={{
              fontSize: title.length > 52 ? "46px" : "56px",
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: "-1px",
              color: "#FFFFFF",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 500,
              lineHeight: 1.4,
              color: "#D6D3D1",
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom Metadata Pills + URL */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: "14px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                fontSize: "20px",
                fontWeight: 700,
                color: "#F5F5F4",
              }}
            >
              {ects}
            </div>
            <div
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: "14px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                fontSize: "20px",
                fontWeight: 700,
                color: "#F5F5F4",
              }}
            >
              {country}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontWeight: 700,
              color: "#A8A29E",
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
