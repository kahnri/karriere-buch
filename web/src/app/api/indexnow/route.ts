import { NextResponse } from "next/server";
import { VERIFIED_PROGRAMS } from "@/data/curricula_catalog";
import { SEO_UNIVERSITIES } from "@/data/seo_universities";
import { LEXIKON_TERMS } from "@/data/lexikon_terms";
import { ALL_AI_CAREER_ROLES } from "@/data/ai_career_roles";
import { DACH_CITIES } from "@/data/dachCities";
import { SITE_HOST, SITE_URL } from "@/lib/siteConfig";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const INDEXNOW_HOST = SITE_HOST;
const INDEXNOW_KEY = "karrierebuch2026indexnowkey";
const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const BASE_URL = SITE_URL;

function collectAllCanonicalUrls(): string[] {
  const staticPaths = [
    "/",
    "/hub",
    "/berufe",
    "/berufe-vergleich",
    "/brutto-netto",
    "/staedte",
    "/visum-check",
    "/preise",
    "/studiengaenge",
    "/hochschulen",
    "/rechner",
    "/abschlussnoten-rechner",
    "/notenumrechner",
    "/bafoeg-check",
    "/gehaltsrechner",
    "/vergleich",
    "/master-check",
    "/vorlagen",
    "/lexikon",
    "/about",
    "/impressum",
    "/datenschutz",
    "/agb",
    "/kuendigen",
    "/llms.txt",
    "/llms-full.txt",
  ];

  const urls = new Set<string>(
    staticPaths.map((p) => (p === "/" ? BASE_URL : `${BASE_URL}${p}`))
  );

  for (const role of ALL_AI_CAREER_ROLES) {
    urls.add(`${BASE_URL}/berufe/${role.slug}`);
  }
  for (const city of DACH_CITIES) {
    urls.add(`${BASE_URL}/staedte/${city.slug}`);
  }
  for (const prog of VERIFIED_PROGRAMS) {
    urls.add(`${BASE_URL}/studiengaenge/${prog.slug}`);
  }
  for (const uni of SEO_UNIVERSITIES) {
    urls.add(`${BASE_URL}/hochschulen/${uni.slug}`);
  }
  for (const term of LEXIKON_TERMS) {
    urls.add(`${BASE_URL}/lexikon/${term.slug}`);
  }

  return Array.from(urls);
}

async function submitToIndexNow(customUrls?: string[]) {
  const urlList =
    customUrls && customUrls.length > 0 ? customUrls : collectAllCanonicalUrls();

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify({
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList,
    }),
  });

  const responseText = await res.text().catch(() => "");

  return NextResponse.json(
    {
      ok: res.ok,
      submittedCount: urlList.length,
      indexNowStatus: res.status,
      keyLocation: INDEXNOW_KEY_LOCATION,
      responseText: responseText || undefined,
    },
    { status: res.ok ? 200 : 502 }
  );
}

export async function GET() {
  try {
    return await submitToIndexNow();
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "IndexNow submission failed",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { urlList?: unknown };
    const customUrls = Array.isArray(body?.urlList)
      ? body.urlList.filter(
          (u): u is string =>
            typeof u === "string" && u.startsWith(`${BASE_URL}`)
        )
      : undefined;

    return await submitToIndexNow(customUrls);
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "IndexNow submission failed",
      },
      { status: 500 }
    );
  }
}
