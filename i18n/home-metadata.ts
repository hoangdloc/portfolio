import type { Metadata } from "next";
import { type Locale, translate } from ".";
import { localePath, sitePath } from "./routes";

export function homeMetadata(locale: Locale): Metadata {
  const title = translate(locale, "meta.title");
  const description = translate(locale, "meta.description");
  const siteUrl = process.env.SITE_URL;

  return {
    title,
    description,
    other: { "page-type": "software", "site-kind": "software" },
    openGraph: { title, description, type: "website" },
    ...(siteUrl && {
      metadataBase: new URL(siteUrl),
      alternates: {
        canonical: sitePath(localePath(locale)),
        languages: {
          en: sitePath("/"),
          vi: sitePath("/vi/"),
          "x-default": sitePath("/"),
        },
      },
    }),
  };
}
