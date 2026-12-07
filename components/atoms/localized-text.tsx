"use client";

import {
  defaultLocale,
  hasTranslation,
  type TranslationKey,
  translate,
} from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";

export function LocalizedText({ messageKey }: { messageKey: TranslationKey }) {
  const [locale] = useLocale();
  const text = translate(locale, messageKey);

  return (
    <span lang={hasTranslation(locale, messageKey) ? locale : defaultLocale}>
      {text}
    </span>
  );
}
