"use client";

import { AppWindow, BriefcaseBusiness, House, Route } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LocalizedText } from "@/components/atoms/localized-text";
import { translate } from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";
import { localePath, sitePath } from "@/i18n/routes";
import { homeSection } from "@/lib/portfolio/home-sections";

const sections = [
  { id: homeSection.overview, Icon: House },
  { id: homeSection.expertise, Icon: AppWindow },
  { id: homeSection.approach, Icon: Route },
  { id: homeSection.experience, Icon: BriefcaseBusiness },
] as const;

export function SiteNavigation() {
  const locale = useLocale();
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (
      pathname !== localePath(locale) &&
      `${pathname}/` !== localePath(locale)
    ) {
      setActive(null);
      return;
    }

    const elements = sections.map(({ id }) => document.getElementById(id));
    function updateActive() {
      const cutoff = window.innerHeight * 0.45;
      const current = elements.findLast(
        (section) => section && section.getBoundingClientRect().top < cutoff,
      );
      setActive(current?.id ?? homeSection.overview);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [locale, pathname]);

  return (
    <nav
      className="site-navigation"
      aria-label={translate(locale, "nav.label")}
    >
      {sections.map(({ id, Icon }) => (
        <a
          className="site-nav-link focus-visible:focus-ring"
          key={id}
          href={`${sitePath(localePath(locale))}#${id}`}
          data-ga-action="section_nav"
          data-ga-target={id}
          aria-current={active === id ? "location" : undefined}
        >
          <Icon aria-hidden="true" strokeWidth={1.65} />
          <LocalizedText messageKey={`nav.${id}`} />
        </a>
      ))}
    </nav>
  );
}
