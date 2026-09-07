import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const origin = req.headers.get("origin") || req.nextUrl.origin || "http://localhost:3000";
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID;

  if (!clientId || !clientId.trim()) {
    return NextResponse.json(
      {
        ok: false,
        error: "MISSING_CLIENT_ID",
        message: "Google Client ID ist noch nicht konfiguriert.",
      },
      { status: 400 }
    );
  }

  const redirectUri = `${origin}/api/auth/callback/google`;
  const scope = encodeURIComponent("openid email profile");
  const state = encodeURIComponent(Math.random().toString(36).substring(2));

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(
    clientId.trim()
  )}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${scope}&state=${state}&prompt=select_account`;

  return NextResponse.redirect(authUrl);
}
