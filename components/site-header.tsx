"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { hasTranslation, translate } from "@/app/i18n";
import { useLocale } from "@/app/i18n/locale-provider";
import { Icon, Mark } from "@/app/icons";
import { PreferencesGroup } from "./preferences-group";

const sections = [
  { id: "overview", icon: "home" },
  { id: "expertise", icon: "web" },
  { id: "approach", icon: "steps" },
  { id: "experience", icon: "case" },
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
          (section) =>
            section &&
            section.getBoundingClientRect().top < window.innerHeight * 0.45,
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
    <header className="header nav">
      <a className="skip skip-link" href="#content">
        {translate(locale, "nav.skip")}
      </a>
      <div className="container wrap nav-row">
        <a className="brand" href="/#overview">
          <Mark />
          {translate(locale, "profile.name")}
        </a>
        <nav aria-label={translate(locale, "nav.label")}>
          {sections.map(({ id, icon }) => {
            const key = `nav.${id}` as const;
            const label = translate(locale, key);
            return (
              <a
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                <Icon name={icon} />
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
