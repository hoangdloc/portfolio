import { en } from "./en";
import { vi } from "./vi";

export type TranslationKey = keyof typeof en;
export const defaultLocale = "en";
export const locales = [defaultLocale, "vi"] as const;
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
