"use client";

import { ArrowUp } from "lucide-react";
import { LocalizedText } from "@/components/atoms/localized-text";
import { SiteBrand } from "@/components/molecules/site-brand";
import { translate } from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";
import { sitePath } from "@/i18n/routes";
import { homeSection } from "@/portfolio/home-sections";

const profiles = [
  { name: "linkedin", url: process.env.NEXT_PUBLIC_LINKEDIN_URL },
  { name: "github", url: process.env.NEXT_PUBLIC_GITHUB_URL },
  { name: "facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL },
  { name: "instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
] as const;

export function SiteFooter() {
  const locale = useLocale();

  return (
    <footer className="page-wrap flex flex-col gap-4 py-6 phone:py-4.5">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <SiteBrand href={`#${homeSection.overview}`} />
        <ul
          aria-label={translate(locale, "social.label")}
          className="flex flex-wrap items-center gap-1 phone:order-last phone:w-full"
        >
          {profiles.map(({ name, url }) => {
            const label = translate(locale, `social.${name}`);
            const icon = (
              <>
                <span
                  aria-hidden="true"
                  className="size-5 bg-current"
                  style={{
                    mask: `url(${sitePath(`/icons/social/${name}.svg`)}) center / contain no-repeat`,
                  }}
                />
                <span className="sr-only">{label}</span>
              </>
            );
            return (
              <li key={name}>
                {url ? (
                  <a
                    className="social-icon"
                    href={url}
                    title={label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {icon}
                  </a>
                ) : (
                  <span className="social-icon" title={label}>
                    {icon}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <a
          href={`#${homeSection.overview}`}
          className="secondary-action phone:text-[13px]"
        >
          <LocalizedText messageKey="nav.top" />
          <ArrowUp aria-hidden="true" strokeWidth={1.65} />
        </a>
      </div>
      <small className="text-center text-xs text-muted">
        © 2026 Loc Hoang Dinh
      </small>
    </footer>
  );
}
