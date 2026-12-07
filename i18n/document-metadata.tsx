"use client";

import { useEffect } from "react";
import { type TranslationKey, translate } from ".";
import { useLocale } from "./locale-provider";

export function DocumentMetadata({
  titleKey,
  descriptionKey,
}: {
  titleKey: TranslationKey;
  descriptionKey?: TranslationKey;
}) {
  const [locale] = useLocale();

  useEffect(() => {
    document.title = translate(locale, titleKey);
    if (descriptionKey) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", translate(locale, descriptionKey));
    }
  }, [locale, titleKey, descriptionKey]);

  return null;
}
