"use client";

import {
  ChevronDown,
  Globe,
  type LucideIcon,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import { type Locale, locales, type TranslationKey, translate } from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";
import {
  defaultTheme,
  type Theme,
  themeKey,
  themes,
} from "@/preferences/theme";
import { useStoredChoice } from "@/preferences/use-stored-choice";

const themeIcons = { dark: Moon, light: Sun, system: Monitor } satisfies Record<
  Theme,
  LucideIcon
>;

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function PreferencesGroup() {
  const [locale, chooseLocale] = useLocale();
  const [theme, chooseTheme] = useStoredChoice(
    themeKey,
    themes,
    defaultTheme,
    applyTheme,
  );
  const ThemeIcon = themeIcons[theme];
  const t = (key: TranslationKey) => translate(locale, key);

  return (
    <div className="glass-panel flex items-center justify-self-end gap-1 rounded-glass-control px-1.25 dock:col-start-2 dock:row-start-1 dock:gap-0 dock:px-0.5">
      <label className="preference-choice">
        <Globe aria-hidden="true" strokeWidth={1.65} />
        <span aria-hidden="true">{t(`settings.short.${locale}`)}</span>
        <ChevronDown aria-hidden="true" strokeWidth={1.65} />
        <select
          className="preference-select"
          aria-label={t("settings.language")}
          value={locale}
          onChange={(event) => chooseLocale(event.target.value as Locale)}
        >
          {locales.map((code) => (
            <option
              className="bg-surface text-ink"
              key={code}
              value={code}
              lang={code}
            >
              {t(`settings.${code}`)}
            </option>
          ))}
        </select>
      </label>
      <label className="preference-choice">
        <ThemeIcon aria-hidden="true" strokeWidth={1.65} />
        <ChevronDown aria-hidden="true" strokeWidth={1.65} />
        <select
          className="preference-select"
          aria-label={t("settings.theme")}
          value={theme}
          onChange={(event) => chooseTheme(event.target.value as Theme)}
        >
          {themes.map((mode) => (
            <option className="bg-surface text-ink" key={mode} value={mode}>
              {t(`settings.${mode}`)}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
