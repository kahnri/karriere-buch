import { NextRequest } from "next/server";

/**
 * Returns the absolute base URL of the application.
 * Reliably handles:
 * 1. NEXT_PUBLIC_APP_URL environment variable
 * 2. Incoming Request headers (x-forwarded-host, x-forwarded-proto, host) for custom domains on Vercel
 * 3. Vercel System variables (VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL)
 * 4. Localhost fallback
 */
export function getAppBaseUrl(req?: NextRequest): string {
  // 1. Explicit environment variable override
  if (process.env.NEXT_PUBLIC_APP_URL && process.env.NEXT_PUBLIC_APP_URL.trim()) {
    return process.env.NEXT_PUBLIC_APP_URL.trim().replace(/\/$/, "");
  }

  // 2. Incoming request headers (works seamlessly for custom domains on Vercel)
  if (req) {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    if (host) {
      const proto =
        req.headers.get("x-forwarded-proto") ||
        (host.includes("localhost") || host.includes("127.0.0.1") ? "http" : "https");
      return `${proto}://${host}`;
    }
    if (req.nextUrl?.origin && !req.nextUrl.origin.includes("undefined")) {
      return req.nextUrl.origin;
    }
  }

  // 3. Vercel production system variables
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  // 4. Localhost fallback
  return "http://localhost:3000";
}
