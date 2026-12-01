"use client";

import Image from "next/image";
import Script from "next/script";
import { useEffect, useState } from "react";
import {
  hasTranslation,
  isComplete,
  type Locale,
  locales,
  type TranslationKey,
  translate,
} from "./i18n";
import { Icon, Mark } from "./icons";
import {
  localeKey,
  readChoice,
  saveChoice,
  type Theme,
  themeKey,
  themes,
} from "./preferences";

const sections = ["overview", "expertise", "approach", "experience"] as const;
const stack = ["javascript", "typescript", "react", "next", "node"] as const;
const skills = [
  { id: "web", tech: ["react", "next", "typescript", "query"] },
  { id: "mobile", tech: ["native", "typescript", "redux", "jest"] },
  { id: "data", tech: ["node", "nest", "rest", "postgres"] },
  { id: "quality", tech: ["jest", "vitest", "playwright"] },
] as const;

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [active, setActive] = useState<string>("overview");
  const t = (key: TranslationKey) => translate(locale, key);
  const copy = (key: TranslationKey) => (
    <span key={t(key)} lang={hasTranslation(locale, key) ? locale : "en"}>
      {t(key)}
    </span>
  );

  useEffect(() => {
    function restore() {
      setLocale(readChoice(localeKey, locales, "en"));
      const savedTheme = readChoice(themeKey, themes, "dark");
      document.documentElement.dataset.theme = savedTheme;
      setTheme(savedTheme);
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);

  useEffect(() => {
    document.documentElement.lang = hasTranslation(locale, "hero.intro")
      ? locale
      : "en";
    document.title = translate(locale, "meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translate(locale, "meta.description"));
  }, [locale]);

  useEffect(() => {
    const elements = sections.map((id) => document.getElementById(id));
    function onScroll() {
      const current = elements
        .filter(
          (section) =>
            section &&
            section.getBoundingClientRect().top < window.innerHeight * 0.45,
        )
        .at(-1);
      if (current) setActive(current.id);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <header className="header nav">
        <a className="skip skip-link" href="#content">
          {t("nav.skip")}
        </a>
        <div className="container wrap nav-row">
          <a className="brand" href="#overview">
            <Mark />
            {t("profile.name")}
          </a>
          <nav aria-label={t("nav.label")}>
            {sections.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                {copy(`nav.${id}`)}
              </a>
            ))}
          </nav>
          <div className="preferences">
            <label className="choice language">
              <Icon name="globe" />
              <span aria-hidden="true">{t(`settings.short.${locale}`)}</span>
              <Icon name="down" />
              <select
                aria-label={t("settings.language")}
                value={locale}
                onChange={(event) => {
                  const next = event.target.value as Locale;
                  setLocale(next);
                  saveChoice(localeKey, next);
                }}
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
                  theme === "dark"
                    ? "moon"
                    : theme === "light"
                      ? "sun"
                      : "monitor"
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
        </div>
      </header>
      <main id="content">
        {!isComplete(locale) && (
          <output className="locale-note">{copy("settings.fallback")}</output>
        )}
        <section
          id="overview"
          className="overview hero hero--product"
          data-enter
        >
          <div className="container wrap hero-layout">
            <div className="hero-head">
              <h1>
                {copy("hero.title")} <em>{copy("hero.emphasis")}</em>
              </h1>
              <div className="hero-copy">
                <p>{copy("hero.intro")}</p>
                <div className="actions">
                  <a className="primary btn btn--primary" href="#expertise">
                    {copy("hero.explore")}
                    <Icon name="arrow" />
                  </a>
                  <a className="secondary link" href="#experience">
                    {copy("hero.experience")}
                    <Icon name="down" />
                  </a>
                </div>
              </div>
              <div className="artwork" data-visual>
                <picture className="sculpture">
                  <source
                    media="(max-width: 680px)"
                    srcSet="/art/liquid-braces-small.webp"
                  />
                  <Image
                    src="/art/liquid-braces.webp"
                    width={1088}
                    height={1000}
                    alt=""
                    unoptimized
                    loading="eager"
                    fetchPriority="high"
                  />
                </picture>
              </div>
            </div>
            <div className="core-stack">
              <span className="stack-heading">{copy("stack.label")}</span>
              <ul>
                {stack.map((id) => (
                  <li key={id} className={`tech-${id}`}>
                    <Image
                      src={`/assets/icons/${id === "next" ? "nextjs" : id === "node" ? "nodejs" : id}.svg`}
                      width={24}
                      height={24}
                      alt=""
                      unoptimized
                    />
                    {copy(`tech.${id}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="expertise section" id="expertise">
          <div className="container wrap content-section">
            <div className="section-intro">
              <h2>{copy("expertise.heading")}</h2>
              <p>{copy("expertise.intro")}</p>
            </div>
            <div className="skill-list">
              {skills.map(({ id, tech }, index) => (
                <details
                  className="skill"
                  name="expertise"
                  open={index === 0}
                  key={id}
                >
                  <summary>
                    <span className="skill-icon">
                      <Icon name={id} />
                    </span>
                    <h3>{copy(`expertise.${id}.title`)}</h3>
                    <span className="expand">
                      <Icon name="plus" />
                      <Icon name="minus" />
                    </span>
                  </summary>
                  <div className="skill-body">
                    <p>{copy(`expertise.${id}.body`)}</p>
                    <ul className="tags">
                      {tech.map((tool) => (
                        <li key={tool}>{copy(`tech.${tool}`)}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="delivery section" id="approach">
          <div className="container wrap content-section">
            <div className="section-intro">
              <h2>{copy("approach.heading")}</h2>
              <p>{copy("approach.intro")}</p>
            </div>
            <ol className="delivery-list">
              {(["plan", "build", "check"] as const).map((step, index) => (
                <li key={step}>
                  <span className="step-icon">
                    <Icon
                      name={
                        index === 0 ? "data" : index === 1 ? "web" : "quality"
                      }
                    />
                  </span>
                  <div>
                    <h3>{copy(`approach.${step}.title`)}</h3>
                    <p>{copy(`approach.${step}.body`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section
          className="experience section"
          id="experience"
          data-moment="letters-assemble"
        >
          <div className="container wrap content-section">
            <div className="section-intro">
              <h2 className="mo-la__type" aria-label={t("experience.heading")}>
                {copy("experience.heading")}
              </h2>
              <p>{copy("experience.intro")}</p>
            </div>
            <div className="experience-list">
              {(["logistics", "marketplace", "internal"] as const).map((id) => (
                <article key={id}>
                  <span className="domain-icon">
                    <Icon
                      name={
                        id === "logistics"
                          ? "mobile"
                          : id === "marketplace"
                            ? "web"
                            : "data"
                      }
                    />
                  </span>
                  <h3>{copy(`experience.${id}.title`)}</h3>
                  <p>{copy(`experience.${id}.body`)}</p>
                </article>
              ))}
            </div>
            <div>
              <a className="primary btn btn--primary" href="#expertise">
                {copy("hero.explore")}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="closing">
        <div className="container wrap footer-row">
          <a href="#overview" className="brand">
            <Mark />
            {t("profile.name")}
          </a>
          <a href="#overview" className="secondary">
            {copy("nav.top")}
            <Icon name="up" />
          </a>
        </div>
      </footer>
      <Script
        src="/assets/motion/motion.js"
        type="module"
        strategy="afterInteractive"
      />
      <Script
        src="/assets/moments/moments.js"
        type="module"
        strategy="afterInteractive"
      />
    </>
  );
}
