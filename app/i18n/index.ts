import { en } from "./en";
import { vi } from "./vi";

export type TranslationKey = keyof typeof en;
export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];
const catalogs: Record<Locale, Partial<Record<TranslationKey, string>>> = {
  en,
  vi,
};

export function translate(locale: Locale, key: TranslationKey): string {
  return catalogs[locale][key] ?? en[key];
}

export function hasTranslation(locale: Locale, key: TranslationKey) {
  return catalogs[locale][key] !== undefined;
}

export function isComplete(locale: Locale) {
  return Object.keys(en).every((key) =>
    hasTranslation(locale, key as TranslationKey),
  );
}
