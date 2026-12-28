"use client";

import { PreferencesGroup } from "@/components/molecules/preferences-group";
import { SiteBrand } from "@/components/molecules/site-brand";
import { SiteNavigation } from "@/components/molecules/site-navigation";
import { translate } from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";
import { localePath, sitePath } from "@/i18n/routes";
import { homeSection } from "@/lib/portfolio/home-sections";

export function SiteHeader() {
  const locale = useLocale();

  return (
    <header className="sticky top-0 z-5 h-(--site-header-height) border-b border-line bg-glass-header backdrop-blur-glass-header backdrop-saturate-(--glass-header-saturation) dock:bg-page dock:backdrop-filter-none">
      <a
        className="fixed -top-20 z-20 left-[max(20px,calc((100vw-min(var(--container-page),90vw))/2))] bg-ink px-4.5 py-3 text-page focus:top-3 focus-visible:focus-ring"
        href="#content"
      >
        {translate(locale, "nav.skip")}
      </a>
      <div className="page-wrap grid h-full grid-cols-[1fr_auto_1fr] items-center gap-x-6 dock:grid-cols-[1fr_auto] max-[360px]:gap-x-2">
        <SiteBrand
          href={`${sitePath(localePath(locale))}#${homeSection.overview}`}
        />
        <SiteNavigation />
        <PreferencesGroup />
      </div>
    </header>
  );
}
