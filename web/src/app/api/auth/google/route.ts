import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { credential, access_token } = body;

    let googleId = "";
    let email = "";
    let name = "";
    let picture = "";

    if (access_token && typeof access_token === "string") {
      // Fetch user profile from Google UserInfo endpoint using access_token
      const userRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      });

      if (!userRes.ok) {
        const errData = await userRes.json().catch(() => ({}));
        return NextResponse.json(
          { error: errData.error_description || errData.error || "Google-Benutzerdaten konnten nicht abgerufen werden." },
          { status: 401 }
        );
      }

      const payload = await userRes.json();
      googleId = payload.sub || Date.now().toString();
      email = payload.email || "";
      name = payload.name || payload.given_name || email.split("@")[0] || "Google-Nutzer";
      picture = payload.picture || "";
    } else if (credential && typeof credential === "string") {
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
      googleId = payload.sub;
      email = payload.email || "";
      name = payload.name || payload.given_name || email.split("@")[0] || "Google-Nutzer";
      picture = payload.picture || "";
    } else {
      return NextResponse.json(
        { error: "Ungültige Google-Anmeldedaten übermittelt." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      user: {
        id: `usr_g_${googleId.slice(0, 15)}`,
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
