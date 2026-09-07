import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const error = req.nextUrl.searchParams.get("error");
  const origin = req.headers.get("origin") || req.nextUrl.origin || "http://localhost:3000";

  if (error || !code) {
    console.warn("Google OAuth callback error:", error);
    return NextResponse.redirect(
      `${origin}/?auth_error=${encodeURIComponent(error || "Zugriff verweigert oder kein Autorisierungscode übermittelt")}`
    );
  }

  const clientId = (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID || "").trim();
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET || "").trim();

  try {
    const redirectUri = `${origin}/api/auth/callback/google`;
    const params = new URLSearchParams();
    params.append("code", code);
    params.append("client_id", clientId);
    if (clientSecret) {
      params.append("client_secret", clientSecret);
    }
    params.append("redirect_uri", redirectUri);
    params.append("grant_type", "authorization_code");

    // Exchange authorization code with Google Token Endpoint
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    const tokenData = await tokenRes.json();

    if (!tokenRes.ok) {
      console.error("Google Token Exchange Failed:", tokenData);
      return NextResponse.redirect(
        `${origin}/?auth_error=${encodeURIComponent(tokenData.error_description || tokenData.error || "Token-Austausch fehlgeschlagen")}`
      );
    }

    let profile: any = null;

    // 1. Try to fetch user info via access_token
    if (tokenData.access_token) {
      const userRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      });
      if (userRes.ok) {
        profile = await userRes.json();
      }
    }

    // 2. Fallback: Parse id_token payload
    if (!profile && tokenData.id_token) {
      const tokenParts = tokenData.id_token.split(".");
      if (tokenParts.length === 3) {
        const payloadJson = Buffer.from(tokenParts[1], "base64").toString("utf-8");
        profile = JSON.parse(payloadJson);
      }
    }

    if (!profile || !profile.email) {
      return NextResponse.redirect(
        `${origin}/?auth_error=${encodeURIComponent("Google-Benutzerprofil konnte nicht abgerufen werden.")}`
      );
    }

    const googleId = profile.sub || Date.now().toString();
    const email = profile.email;
    const name = profile.name || profile.given_name || email.split("@")[0] || "Google Nutzer";
    const avatarUrl = profile.picture || "";

    const authenticatedUser = {
      id: `usr_g_${googleId.slice(0, 15)}`,
      name,
      email,
      avatarUrl,
      provider: "google",
    };

    const encodedUser = encodeURIComponent(JSON.stringify(authenticatedUser));
    return NextResponse.redirect(`${origin}/?auth=google_success&user=${encodedUser}`);
  } catch (err: any) {
    console.error("Google OAuth Callback Exception:", err);
    return NextResponse.redirect(
      `${origin}/?auth_error=${encodeURIComponent(err.message || "Serverfehler bei der Google-Authentifizierung")}`
    );
  }
}
