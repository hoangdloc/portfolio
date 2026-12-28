"use client";

import { createContext, type ReactNode, useContext } from "react";
import { defaultLocale, type Locale } from ".";

const LocaleContext = createContext<Locale>(defaultLocale);

export function LocaleProvider({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
