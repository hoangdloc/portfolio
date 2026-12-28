import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { homeLanguageUrls } from "@/lib/portfolio/site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = homeLanguageUrls();

  return locales.flatMap((locale) => {
    const url = languages[locale];
    return url ? [{ url, alternates: { languages } }] : [];
  });
}
