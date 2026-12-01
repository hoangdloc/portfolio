"use client";

import { useEffect, useState } from "react";
import { type Locale, locales, type TranslationKey, translate } from "@/i18n";
import { readChoice, saveChoice, type Theme, themeKey, themes } from "@/app/preferences";
import { Icon } from "@/components/icons";

export function PreferencesGroup({
  locale,
  chooseLocale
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
    <div className="glass-panel flex items-center justify-self-end gap-1 rounded-glass-control px-[5px] dock:col-start-2 dock:row-start-1 dock:gap-0 dock:px-0.5">
      <label className="preference-choice">
        <Icon name="globe" />
        <span aria-hidden="true">{t(`settings.short.${locale}`)}</span>
        <Icon name="down" />
        <select
          className="preference-select"
          aria-label={t("settings.language")}
          value={locale}
          onChange={event => chooseLocale(event.target.value as Locale)}
        >
          {locales.map(code => (
            <option className="bg-surface text-ink" key={code} value={code} lang={code}>
              {t(`settings.${code}`)}
            </option>
          ))}
        </select>
      </label>
      <label className="preference-choice">
        <Icon name={theme === "dark" ? "moon" : theme === "light" ? "sun" : "monitor"} />
        <Icon name="down" />
        <select
          className="preference-select"
          aria-label={t("settings.theme")}
          value={theme}
          onChange={event => {
            const next = event.target.value as Theme;
            document.documentElement.dataset.theme = next;
            setTheme(next);
            saveChoice(themeKey, next);
          }}
        >
          {themes.map(mode => (
            <option className="bg-surface text-ink" key={mode} value={mode}>
              {t(`settings.${mode}`)}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
