import { ImageResponse } from "next/og";

export const alt =
  "KarriereBuch – Offizieller Bologna & ECTS Studienplan- & Modulhandbuch-Navigator";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141312",
          color: "#FAF9F5",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Badge & Brand */}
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
              KB
            </div>
            <div
              style={{
                fontSize: "34px",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                display: "flex",
              }}
            >
              <span>Karriere</span>
              <span style={{ color: "#E5322D" }}>Buch</span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "rgba(245, 158, 11, 0.16)",
              border: "1px solid rgba(245, 158, 11, 0.4)",
              color: "#FBBF24",
              fontSize: "18px",
              fontWeight: 800,
            }}
          >
            DACH Hochschulen • Bologna & ECTS Navigator
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "60px",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Kein Semester mehr an unübersichtliche Modulhandbücher verlieren.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#A8A29E",
              fontWeight: 500,
            }}
          >
            PDF-Modulhandbuch hochladen • Voraussetzungsketten als Graph sehen •
            ECTS-Rechner & Studierenden-Forum
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid #292524",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: "12px",
                backgroundColor: "#1F1D1B",
                color: "#E7E5E4",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              ✓ TU Dortmund • RWTH • TUM • KIT • ETH • TU Wien
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: "12px",
                backgroundColor: "#E5322D",
                color: "#FFFFFF",
                fontSize: "18px",
                fontWeight: 800,
              }}
            >
              karrierebuch.app
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
