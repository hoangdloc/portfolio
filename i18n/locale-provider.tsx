"use client";

import { createContext, type ReactNode, useContext, useEffect } from "react";
import { useStoredChoice } from "@/preferences/use-stored-choice";
import { defaultLocale, type Locale, locales } from ".";

const localeKey = "portfolio.language";
const LocaleContext = createContext<
  readonly [Locale, (next: Locale) => void] | null
>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const choice = useStoredChoice(localeKey, locales, defaultLocale);
  const [locale] = choice;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <LocaleContext value={choice}>{children}</LocaleContext>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale requires a LocaleProvider");
  }
  return context;
}
