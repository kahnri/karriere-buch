export const SITE_HOST = (
  process.env.NEXT_PUBLIC_SITE_HOST || "www.karrierebuch.app"
)
  .replace(/^https?:\/\//i, "")
  .replace(/\/+$/, "");

export const SITE_URL = `https://${SITE_HOST}`;

export function buildOgImageUrl(params: {
  title: string;
  subtitle?: string;
  badge?: string;
  ects?: string;
  country?: string;
}): string {
  const qs = new URLSearchParams();
  qs.set("title", params.title);
  if (params.subtitle) qs.set("subtitle", params.subtitle);
  if (params.badge) qs.set("badge", params.badge);
  if (params.ects) qs.set("ects", params.ects);
  if (params.country) qs.set("country", params.country);
  return `${SITE_URL}/api/og?${qs.toString()}`;
}
