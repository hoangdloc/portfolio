import type { Locale } from ".";

export function sitePath(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
}

export function localePath(locale: Locale) {
  return locale === "vi" ? "/vi/" : "/";
}
