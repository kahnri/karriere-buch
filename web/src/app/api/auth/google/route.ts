import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { credential } = body;

    if (!credential || typeof credential !== "string") {
      return NextResponse.json(
        { error: "Ungültiges Google-Credential übermittelt." },
        { status: 400 }
      );
    }

    // Verify token with Google TokenInfo API
    const response = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    );

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: errData.error_description || "Google-Token konnte nicht verifiziert werden." },
        { status: 401 }
      );
    }

    const payload = await response.json();

    // Payload includes: sub, email, email_verified, name, picture, given_name, family_name
    const googleId = payload.sub;
    const email = payload.email || "";
    const name = payload.name || payload.given_name || email.split("@")[0] || "Google-Nutzer";
    const picture = payload.picture || "";

    return NextResponse.json({
      ok: true,
      user: {
        id: `usr_g_${googleId.slice(0, 12)}`,
        name,
        email,
        avatarUrl: picture,
        provider: "google",
      },
    });
  } catch (err: any) {
    console.error("Google auth verification error:", err);
    return NextResponse.json(
      { error: "Serverfehler bei der Google-Authentifizierung." },
      { status: 500 }
    );
  }
}
