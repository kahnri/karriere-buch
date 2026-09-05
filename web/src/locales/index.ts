import { tr } from "./tr";
import { de } from "./de";
import { en } from "./en";

export type Locale = "tr" | "de" | "en";
export type Translations = typeof tr;

export const translations: Record<Locale, Translations> = {
  tr,
  de,
  en,
};

export const localeLabels: Record<Locale, { label: string; flag: string }> = {
  tr: { label: "Türkçe", flag: "🇹🇷" },
  de: { label: "Deutsch", flag: "🇩🇪" },
  en: { label: "English", flag: "🇬🇧" },
};
