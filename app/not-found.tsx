"use client";

import { useEffect } from "react";
import { translate } from "./i18n";
import { useLocale } from "./i18n/locale-provider";
import { Icon } from "./icons";

export default function NotFound() {
  const [locale] = useLocale();
  const title = translate(locale, "error.title");
  const code = translate(locale, "error.code");

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main id="content" className="missing-page" tabIndex={-1}>
      <section className="missing-message">
        <div className="missing-code" aria-hidden="true">
          <span>{code[0]}</span>
          <span className="missing-lens">{code[1]}</span>
          <span>{code[2]}</span>
        </div>
        <h1 aria-label={`${code} · ${title}`}>{title}</h1>
        <p>{translate(locale, "error.description")}</p>
        <a className="primary btn btn--primary" href="/">
          <span className="missing-arrow">
            <Icon name="arrow" />
          </span>
          {translate(locale, "error.home")}
        </a>
      </section>
    </main>
  );
}
