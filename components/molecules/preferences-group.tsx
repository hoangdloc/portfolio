"use client";

import {
  Check,
  ChevronDown,
  Globe,
  type LucideIcon,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { type Locale, locales, type TranslationKey, translate } from "@/i18n";
import { useLocale } from "@/i18n/locale-provider";
import { localePath, sitePath } from "@/i18n/routes";
import {
  defaultTheme,
  type Theme,
  themeKey,
  themes,
} from "@/lib/preferences/theme";
import { useStoredChoice } from "@/lib/preferences/use-stored-choice";

const themeIcons = { dark: Moon, light: Sun, system: Monitor } satisfies Record<
  Theme,
  LucideIcon
>;

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function PreferencesGroup() {
  const locale = useLocale();
  const [theme, chooseTheme] = useStoredChoice(
    themeKey,
    themes,
    defaultTheme,
    applyTheme,
  );
  const t = (key: TranslationKey) => translate(locale, key);

  const [open, setOpen] = useState<"language" | "theme" | null>(null);
  const group = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!group.current?.contains(event.target as Node)) setOpen(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function close() {
    group.current
      ?.querySelector<HTMLButtonElement>("button[aria-expanded=true]")
      ?.focus({ preventScroll: true });
    setOpen(null);
  }

  function picker<T extends Locale | Theme>(
    kind: "language" | "theme",
    value: T,
    choices: readonly T[],
    choose: ((value: T) => void) | undefined,
    trigger: ReactNode,
    icon: (value: T) => ReactNode,
    href?: (value: T) => string,
  ) {
    const expanded = open === kind;
    const label = t(`settings.${kind}`);
    return (
      <>
        <button
          type="button"
          className="preference-choice"
          aria-label={`${label}: ${t(`settings.${value}`)}`}
          aria-expanded={expanded}
          onClick={() => setOpen(expanded ? null : kind)}
        >
          {trigger}
          <ChevronDown aria-hidden="true" />
        </button>
        {(expanded || kind === "language") && (
          <fieldset
            hidden={!expanded}
            className="preference-menu"
            aria-label={label}
          >
            {choices.map((choice) => {
              const content = (
                <>
                  {icon(choice)}
                  <span lang={kind === "language" ? choice : undefined}>
                    {t(`settings.${choice}`)}
                  </span>
                  {choice === value && (
                    <Check className="ml-auto" aria-hidden="true" />
                  )}
                </>
              );

              return href ? (
                <a
                  key={choice}
                  className="preference-option"
                  href={href(choice)}
                  data-ga-action={
                    choice !== value ? "language_change" : undefined
                  }
                  data-ga-target={choice !== value ? choice : undefined}
                  aria-current={choice === value ? "page" : undefined}
                >
                  {content}
                </a>
              ) : (
                <button
                  key={choice}
                  type="button"
                  className="preference-option"
                  aria-pressed={choice === value}
                  data-ga-action={choice !== value ? "theme_change" : undefined}
                  data-ga-target={choice !== value ? choice : undefined}
                  onClick={() => {
                    choose?.(choice);
                    close();
                  }}
                >
                  {content}
                </button>
              );
            })}
          </fieldset>
        )}
      </>
    );
  }

  return (
    <fieldset
      ref={group}
      className="glass-panel relative flex items-center justify-self-end gap-0.5 rounded-glass-control p-0.75 phone:p-0.5 dock:col-start-2 dock:row-start-1"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") close();
      }}
    >
      {picker(
        "language",
        locale,
        locales,
        undefined,
        <>
          <Globe aria-hidden="true" className="narrow-phone:hidden" />
          {t(`settings.short.${locale}`)}
        </>,
        (code) => (
          <span aria-hidden="true" className="w-4 font-mono text-[11px]">
            {t(`settings.short.${code}`)}
          </span>
        ),
        (code) => sitePath(localePath(code)),
      )}
      <span className="h-3.5 w-px bg-line" />
      {picker(
        "theme",
        theme,
        themes,
        chooseTheme,
        themes.map((mode) => {
          const Icon = themeIcons[mode];
          return <Icon key={mode} data-theme-icon={mode} aria-hidden="true" />;
        }),
        (mode) => {
          const Icon = themeIcons[mode];
          return <Icon aria-hidden="true" />;
        },
      )}
    </fieldset>
  );
}
