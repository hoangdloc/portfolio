import { defaultLocale, type Locale } from "@/i18n";
import { localePath, sitePath } from "@/i18n/routes";

const siteOrigin = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;

export function siteUrl(path: string) {
  return siteOrigin ? new URL(sitePath(path), siteOrigin).href : undefined;
}

export function homeUrl(locale: Locale) {
  return siteUrl(localePath(locale));
}

export function homeLanguageUrls() {
  return {
    en: homeUrl("en"),
    vi: homeUrl("vi"),
    "x-default": homeUrl(defaultLocale),
  };
}
