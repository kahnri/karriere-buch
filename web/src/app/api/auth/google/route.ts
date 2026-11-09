import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { access_token, credential } = body as {
      access_token?: string;
      credential?: string;
    };

    if (access_token && typeof access_token === "string") {
      const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Google-Zugriffstoken konnte nicht verifiziert werden." },
          { status: 401 }
        );
      }

      const data = await res.json();
      return NextResponse.json({
        ok: true,
        user: {
          id: data.sub ? `usr_g_${data.sub}` : `usr_g_${Date.now()}`,
          name: data.name || data.given_name || "Studierende/r",
          email: data.email || "",
          avatarUrl: data.picture || undefined,
        },
      });
    }

    if (credential && typeof credential === "string") {
      const res = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
      );

      if (!res.ok) {
        return NextResponse.json(
          { error: "Google-ID-Token konnte nicht verifiziert werden." },
          { status: 401 }
        );
      }

      const data = await res.json();
      return NextResponse.json({
        ok: true,
        user: {
          id: data.sub ? `usr_g_${data.sub}` : `usr_g_${Date.now()}`,
          name: data.name || data.given_name || "Studierende/r",
          email: data.email || "",
          avatarUrl: data.picture || undefined,
        },
      });
    }

    return NextResponse.json(
      { error: "Kein gültiges Google-Token übergeben." },
      { status: 400 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unbekannter Fehler";
    return NextResponse.json(
      { error: `Google-Authentifizierungsfehler: ${message}` },
      { status: 500 }
    );
  }
}
