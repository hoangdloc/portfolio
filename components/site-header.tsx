"use client";

import { AppWindow, BriefcaseBusiness, House, Route } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { hasTranslation, translate } from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";
import { BrandMark } from "./brand-mark";
import { PreferencesGroup } from "./preferences-group";

const sections = [
  { id: "overview", Icon: House },
  { id: "expertise", Icon: AppWindow },
  { id: "approach", Icon: Route },
  { id: "experience", Icon: BriefcaseBusiness },
] as const;

export function SiteHeader() {
  const [locale, chooseLocale] = useLocale();
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setActive(null);
      return;
    }

    const elements = sections.map(({ id }) => document.getElementById(id));
    function updateActive() {
      const current = elements
        .filter(
          section => section && section.getBoundingClientRect().top < window.innerHeight * 0.45
        )
        .at(-1);
      setActive(current?.id ?? "overview");
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-5 h-(--site-header-height) border-b border-line bg-glass-header backdrop-blur-glass-header backdrop-saturate-(--glass-header-saturation) dock:bg-page dock:backdrop-filter-none">
      <a
        className="fixed -top-20 z-20 left-[max(20px,calc((100vw-min(var(--container-page),90vw))/2))] bg-ink px-[18px] py-3 text-page focus:top-3 focus-visible:focus-ring"
        href="#content"
      >
        {translate(locale, "nav.skip")}
      </a>
      <div className="page-wrap grid h-full grid-cols-[1fr_auto_1fr] items-center gap-x-6 dock:grid-cols-[1fr_auto] max-[360px]:gap-x-2">
        <a
          className="group site-brand focus-visible:focus-ring"
          href="/#overview"
        >
          <BrandMark />
          {translate(locale, "profile.name")}
        </a>
        <nav
          className="site-navigation"
          aria-label={translate(locale, "nav.label")}
        >
          {sections.map(({ id, Icon }) => {
            const key = `nav.${id}` as const;
            const label = translate(locale, key);
            return (
              <a
                className="site-nav-link focus-visible:focus-ring"
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                <Icon aria-hidden="true" strokeWidth={1.65} />
                <span
                  key={label}
                  lang={hasTranslation(locale, key) ? locale : "en"}
                >
                  {label}
                </span>
              </a>
            );
          })}
        </nav>
        <PreferencesGroup locale={locale} chooseLocale={chooseLocale} />
      </div>
    </header>
  );
}
