import type { HubLocale } from "@/data/ai_career_roles";

export const HUB_LOCALE_KEY = "kb_hub_locale_v1";

function isHubLocale(value: string | null | undefined): value is HubLocale {
  return value === "de" || value === "en" || value === "tr";
}

export function readSavedLocale(): HubLocale {
  if (typeof window === "undefined") return "de";

  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lang");
    if (isHubLocale(fromQuery)) {
      return fromQuery;
    }

    const fromStorage = window.localStorage.getItem(HUB_LOCALE_KEY);
    if (isHubLocale(fromStorage)) {
      return fromStorage;
    }
  } catch {
    // ignore storage failures
  }

  return "de";
}

export function writeSavedLocale(locale: HubLocale): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(HUB_LOCALE_KEY, locale);
    document.documentElement.lang = locale;
  } catch {
    // ignore storage failures
  }
}
