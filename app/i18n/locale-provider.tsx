"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { localeKey, readChoice, saveChoice } from "../preferences";
import { type Locale, locales } from "./index";

const LocaleContext = createContext<
  readonly [Locale, (next: Locale) => void] | null
>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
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

  return (
    <LocaleContext value={[locale, chooseLocale]}>{children}</LocaleContext>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale requires a LocaleProvider");
  }
  return context;
}
