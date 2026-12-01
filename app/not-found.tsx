"use client";

import { useEffect } from "react";
import { translate } from "./i18n";
import { useLocale } from "./i18n/use-locale";

export default function NotFound() {
  const [locale] = useLocale();
  const title = translate(locale, "error.title");

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main className="container missing">
      <h1>{title}</h1>
      <a className="primary" href="/">
        {translate(locale, "error.home")}
      </a>
    </main>
  );
}
