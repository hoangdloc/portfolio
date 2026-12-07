"use client";

import { NotFoundTemplate } from "@/components/templates/not-found-template";
import { translate } from "@/i18n";
import { DocumentMetadata } from "@/i18n/document-metadata";
import { useLocale } from "@/i18n/locale-provider";

export default function NotFound() {
  const [locale] = useLocale();

  return (
    <>
      <DocumentMetadata titleKey="error.title" />
      <NotFoundTemplate
        code={translate(locale, "error.code")}
        title={translate(locale, "error.title")}
        description={translate(locale, "error.description")}
        homeLabel={translate(locale, "error.home")}
      />
    </>
  );
}
