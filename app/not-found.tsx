"use client";

import { useEffect } from "react";
import { Icon } from "../components/icons";
import { translate } from "../i18n";
import { useLocale } from "../i18n/locale-provider";

export default function NotFound() {
  const [locale] = useLocale();
  const title = translate(locale, "error.title");
  const code = translate(locale, "error.code");

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main
      id="content"
      className="flex min-h-[calc(100svh-var(--site-header-height)-var(--site-dock-clearance))] flex-col bg-page error-glow"
      tabIndex={-1}
    >
      <section className="flex flex-1 flex-col items-center justify-center px-5 pt-10 pb-[clamp(48px,9vh,110px)] text-center">
        <div
          className="mb-[clamp(30px,5vh,62px)] flex items-center justify-center gap-[0.015em] pr-[0.07em] text-[clamp(100px,20vw,284px)] leading-[0.85] font-medium tracking-[-0.07em] lining-nums"
          aria-hidden="true"
        >
          <span>{code[0]}</span>
          <span className="error-lens relative isolate h-[0.75em] w-[0.61em] rounded-[50%] text-transparent [transform:rotate(13deg)] motion-safe:animate-error-lens">
            {code[1]}
          </span>
          <span>{code[2]}</span>
        </div>
        <h1
          className="text-[clamp(38px,5vw,72px)] leading-[1.05] font-medium tracking-[-0.05em]"
          aria-label={`${code} · ${title}`}
        >
          {title}
        </h1>
        <p className="mt-4 mb-[25px] max-w-[37ch] text-[clamp(16px,1.3vw,20px)] leading-[1.55] text-muted">
          {translate(locale, "error.description")}
        </p>
        <a className="btn btn--primary primary-action phone:text-[13px]" href="/">
          <span className="rotate-180">
            <Icon name="arrow" />
          </span>
          {translate(locale, "error.home")}
        </a>
      </section>
    </main>
  );
}
