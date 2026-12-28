import type { Metadata } from "next";
import { homeLanguageUrls, homeUrl, siteUrl } from "@/lib/portfolio/site-url";
import { socialCard } from "@/lib/portfolio/social-card";
import { type Locale, translate } from ".";
import { localePath } from "./routes";

const openGraphLocale = { en: "en_US", vi: "vi_VN" } satisfies Record<
  Locale,
  string
>;

export function homeMetadata(locale: Locale): Metadata {
  const title = translate(locale, "meta.title");
  const description = translate(locale, "meta.description");
  const canonical = homeUrl(locale);
  const imageUrl = siteUrl(`${localePath(locale)}opengraph-image.png`);
  const images = imageUrl
    ? [
        {
          ...socialCard,
          url: imageUrl,
          alt: translate(locale, "meta.imageAlt"),
        },
      ]
    : undefined;

  return {
    title,
    description,
    authors: [{ name: translate(locale, "profile.name") }],
    other: { "page-type": "software", "site-kind": "software" },
    alternates: canonical
      ? { canonical, languages: homeLanguageUrls() }
      : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: translate(locale, "profile.name"),
      url: canonical,
      locale: openGraphLocale[locale],
      alternateLocale: openGraphLocale[locale === "en" ? "vi" : "en"],
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images,
    },
  };
}
