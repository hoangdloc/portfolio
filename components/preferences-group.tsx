"use client";

import { useEffect, useState } from "react";
import { type Locale, locales, type TranslationKey, translate } from "@/app/i18n";
import { Icon } from "@/app/icons";
import {
  readChoice,
  saveChoice,
  type Theme,
  themeKey,
  themes,
} from "@/app/preferences";

export function PreferencesGroup({
  locale,
  chooseLocale,
}: {
  locale: Locale;
  chooseLocale: (next: Locale) => void;
}) {
  const [theme, setTheme] = useState<Theme>("dark");
  const t = (key: TranslationKey) => translate(locale, key);
  useEffect(() => {
    function restore() {
      const savedTheme = readChoice(themeKey, themes, "dark");
      document.documentElement.dataset.theme = savedTheme;
      setTheme(savedTheme);
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);

  return (
    <div className="preferences">
      <label className="choice language">
        <Icon name="globe" />
        <span aria-hidden="true">{t(`settings.short.${locale}`)}</span>
        <Icon name="down" />
        <select
          aria-label={t("settings.language")}
          value={locale}
          onChange={(event) => chooseLocale(event.target.value as Locale)}
        >
          {locales.map((code) => (
            <option key={code} value={code} lang={code}>
              {t(`settings.${code}`)}
            </option>
          ))}
        </select>
      </label>
      <label className="choice theme">
        <Icon
          name={
            theme === "dark" ? "moon" : theme === "light" ? "sun" : "monitor"
          }
        />
        <Icon name="down" />
        <select
          aria-label={t("settings.theme")}
          value={theme}
          onChange={(event) => {
            const next = event.target.value as Theme;
            document.documentElement.dataset.theme = next;
            setTheme(next);
            saveChoice(themeKey, next);
          }}
        >
          {themes.map((mode) => (
            <option key={mode} value={mode}>
              {t(`settings.${mode}`)}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
