"use client";

import { BrandMark } from "@/components/atoms/brand-mark";
import { translate } from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";

export function SiteBrand({ href }: { href: string }) {
  const [locale] = useLocale();

  return (
    <a className="group site-brand focus-visible:focus-ring" href={href}>
      <BrandMark />
      {translate(locale, "profile.name")}
    </a>
  );
}
