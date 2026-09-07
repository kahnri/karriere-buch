import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { clientId, clientSecret } = body;

    if (!clientId || typeof clientId !== "string" || !clientId.trim()) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir Google Client ID girin." },
        { status: 400 }
      );
    }

    const cleanClientId = clientId.trim();
    const cleanClientSecret = typeof clientSecret === "string" ? clientSecret.trim() : "";

    const envPath = path.join(process.cwd(), ".env.local");
    let envContent = "";

    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, "utf-8");
    }

    // Update or insert NEXT_PUBLIC_GOOGLE_CLIENT_ID
    if (envContent.includes("NEXT_PUBLIC_GOOGLE_CLIENT_ID=")) {
      envContent = envContent.replace(
        /NEXT_PUBLIC_GOOGLE_CLIENT_ID=.*/g,
        `NEXT_PUBLIC_GOOGLE_CLIENT_ID=${cleanClientId}`
      );
    } else {
      envContent += `\nNEXT_PUBLIC_GOOGLE_CLIENT_ID=${cleanClientId}\n`;
    }

    // Update or insert GOOGLE_CLIENT_SECRET if provided
    if (cleanClientSecret) {
      if (envContent.includes("GOOGLE_CLIENT_SECRET=")) {
        envContent = envContent.replace(
          /GOOGLE_CLIENT_SECRET=.*/g,
          `GOOGLE_CLIENT_SECRET=${cleanClientSecret}`
        );
      } else {
        envContent += `\nGOOGLE_CLIENT_SECRET=${cleanClientSecret}\n`;
      }
    }

    fs.writeFileSync(envPath, envContent, "utf-8");

    // Also update current process.env
    const envKey = "NEXT_PUBLIC_GOOGLE_CLIENT_ID";
    process.env[envKey] = cleanClientId;
    process.env.GOOGLE_CLIENT_ID = cleanClientId;
    if (cleanClientSecret) {
      process.env.GOOGLE_CLIENT_SECRET = cleanClientSecret;
    }

    return NextResponse.json({
      ok: true,
      message: "Google OAuth Client ID başarıyla kaydedildi.",
      clientId: cleanClientId,
    });
  } catch (err: any) {
    console.error("Save Google Config Error:", err);
    return NextResponse.json(
      { error: "Konfigürasyon kaydedilemedi: " + (err.message || "Bilinmeyen hata") },
      { status: 500 }
    );
  }
}
