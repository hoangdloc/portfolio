"use client";

import { useEffect, useState } from "react";
import { localeKey, readChoice, saveChoice } from "../preferences";
import { type Locale, locales } from "./index";

export function useLocale() {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    function restore() {
      setLocale(readChoice(localeKey, locales, "en"));
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function chooseLocale(next: Locale) {
    setLocale(next);
    saveChoice(localeKey, next);
  }

  return [locale, chooseLocale] as const;
}
