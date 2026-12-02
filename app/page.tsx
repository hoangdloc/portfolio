"use client";

import {
  AppWindow,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Database,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone
} from "lucide-react";
import Image from "next/image";
import Script from "next/script";
import { useEffect, useState } from "react";
import { BrandMark } from "../components/brand-mark";
import { FeatureWorkflow } from "../components/feature-workflow";
import { hasTranslation, type TranslationKey, translate } from "../i18n";
import { useLocale } from "../i18n/locale-provider";

const stack = ["javascript", "typescript", "react", "next", "node"] as const;
const skills = [
  {
    id: "web",
    Icon: AppWindow,
    tech: ["react", "next", "typescript", "query"]
  },
  {
    id: "mobile",
    Icon: Smartphone,
    tech: ["native", "typescript", "redux", "jest"]
  },
  { id: "data", Icon: Database, tech: ["node", "nest", "rest", "postgres"] },
  { id: "quality", Icon: ShieldCheck, tech: ["jest", "vitest", "playwright"] }
] as const;

const profiles = [
  { name: "linkedin", url: process.env.NEXT_PUBLIC_LINKEDIN_URL },
  { name: "github", url: process.env.NEXT_PUBLIC_GITHUB_URL },
  { name: "facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL },
  { name: "instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL }
] as const;

const experience = [
  { id: "logistics", Icon: Smartphone },
  { id: "marketplace", Icon: AppWindow },
  { id: "internal", Icon: Database }
] as const;

export default function Home() {
  const [locale] = useLocale();
  const [expandedSkill, setExpandedSkill] = useState<string | null>("web");
  const t = (key: TranslationKey) => translate(locale, key);
  const copy = (key: TranslationKey) => (
    <span key={t(key)} lang={hasTranslation(locale, key) ? locale : "en"}>
      {t(key)}
    </span>
  );

  useEffect(() => {
    document.title = translate(locale, "meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translate(locale, "meta.description"));
  }, [locale]);

  useEffect(() => {
    const surface = document.querySelector<HTMLElement>(".portfolio-ground");
    if (!surface) return;
    // Keep each glow near its page margin, with a fresh placement on each visit.
    for (const [name, min, range] of [
      ["top", 4, 8],
      ["middle", 36, 16],
      ["lower", 72, 16]
    ] as const) {
      surface.style.setProperty(`--glow-${name}`, `${min + Math.random() * range}%`);
    }
  }, []);

  return (
    <>
      <div className="portfolio-ground">
        <main id="content" tabIndex={-1}>
          <section id="overview" className="hero relative" data-enter>
            <div className="page-wrap flex min-h-[calc(100svh-var(--site-header-height))] flex-col justify-center gap-[clamp(24px,5vh,54px)] py-[clamp(35px,7vh,85px)] phone:min-h-0 phone:gap-5 phone:pt-8 phone:pb-5.5 tall-phone:gap-3.5 tall-phone:pt-6 tall-phone:pb-4.5">
              <div className="grid grid-cols-2 grid-rows-[auto_auto] items-end gap-x-[4%] gap-y-6 tablet:gap-x-[2%] tablet:gap-y-5 phone:grid-cols-1 phone:gap-4.5 tall-phone:gap-3">
                <h1 className="self-end text-display font-medium tablet:text-[clamp(52px,8.5vw,76px)] phone:text-[clamp(57px,15.8vw,90px)]">
                  {copy("hero.title")}{" "}
                  <em className="block font-normal text-accent not-italic">
                    {copy("hero.emphasis")}
                  </em>
                </h1>
                <div className="col-start-1 row-start-2 max-w-[43ch] self-start pb-0.75 tablet:max-w-none phone:max-w-none">
                  <p className="text-[clamp(18px,1.42vw,21px)] leading-[1.47] tracking-[-0.023em] wide-copy:text-[17px] tablet:text-[20px] phone:text-[18px]">
                    {copy("hero.intro")}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-5.5 mid:gap-3.5 phone:mt-5.5 phone:gap-2.5 compact:gap-2 phone:[&>a]:flex-1 phone:[&>a]:whitespace-nowrap compact:[&>a]:px-2">
                    <a
                      className="btn btn--primary primary-action phone:text-[13px]"
                      href="#expertise"
                    >
                      {copy("hero.explore")}
                      <ArrowRight aria-hidden="true" strokeWidth={1.65} />
                    </a>
                    <a
                      className="secondary-action phone:glass-action phone:rounded-glass phone:text-[13px]"
                      href="#experience"
                    >
                      {copy("hero.experience")}
                      <ChevronDown aria-hidden="true" strokeWidth={1.65} />
                    </a>
                  </div>
                </div>
                <div
                  className="group relative isolate col-start-2 row-span-2 row-start-1 grid place-items-center self-center before:absolute before:inset-[10%_-3%] before:-z-1 before:rounded-[50%] before:border before:border-glass-rim before:[transform:rotate(-23deg)_scaleY(0.69)] phone:col-start-1 phone:row-span-1 phone:row-start-3 phone:w-[min(81%,340px)] phone:justify-self-center tall-phone:w-[min(74%,300px)]"
                  data-visual
                >
                  <picture className="block w-[min(100%,520px)] motion-safe:animate-sculpture">
                    <source media="(max-width: 680px)" srcSet="/art/liquid-braces-small.webp" />
                    <Image
                      className="h-auto w-full drop-shadow-sculpture motion-safe:transition-transform motion-safe:duration-(--motion-sculpture-hover) motion-safe:ease-sculpture motion-safe:group-hover:[transform:translateY(-7px)_rotate(2deg)]"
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
              <div className="glass-panel flex min-h-[82px] items-center gap-[5%] rounded-glass-strip px-[clamp(16px,2.5vw,36px)] py-5 phone:flex-col phone:items-start phone:gap-3">
                <span className="text-[12px] whitespace-nowrap text-muted">
                  {copy("stack.label")}
                </span>
                <ul className="flex flex-1 items-center justify-between gap-5 tablet:flex-wrap tablet:gap-3 phone:grid phone:w-full phone:grid-cols-2 phone:gap-x-3 phone:gap-y-3.5">
                  {stack.map(id => (
                    <li
                      key={id}
                      className="flex items-center gap-2.5 text-[18px] font-medium tracking-[-0.035em] mid:gap-1.5 mid:text-[15px] phone:text-[14px]"
                    >
                      <Image
                        className={`aspect-square h-auto w-[clamp(28px,2.6vw,42px)] phone:w-[22px] ${id === "next" ? "rounded-full outline outline-muted" : ""}`}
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
          <section id="expertise">
            <div className="page-wrap section-layout">
              <div className="section-intro">
                <h2 className="section-heading">{copy("expertise.heading")}</h2>
                <p className="section-copy">{copy("expertise.intro")}</p>
              </div>
              <div className="glass-panel rounded-glass px-[clamp(15px,2.4vw,34px)]">
                {skills.map(({ id, Icon, tech }) => (
                  <div
                    className="group border-t border-line first:border-t-0"
                    key={id}
                    data-open={expandedSkill === id}
                  >
                    <h3 className="text-card font-medium">
                      <button
                        className="flex min-h-22.5 w-full cursor-pointer items-center gap-5.5 py-4 pr-1.5 text-start ui-transition hover:text-accent focus-visible:focus-ring phone:min-h-18.5 phone:gap-3"
                        type="button"
                        aria-expanded={expandedSkill === id}
                        aria-controls={`panel-${id}`}
                        onClick={() => setExpandedSkill(current => (current === id ? null : id))}
                      >
                        <span className="glass-icon shrink-0">
                          <Icon aria-hidden="true" strokeWidth={1.65} />
                        </span>
                        {copy(`expertise.${id}.title`)}
                        <span className="ml-auto text-muted ui-transition group-hover:text-accent [&>svg]:size-[18px] group-data-[open=true]:[&>svg:first-child]:hidden group-data-[open=false]:[&>svg:last-child]:hidden">
                          <Plus aria-hidden="true" strokeWidth={1.65} />
                          <Minus aria-hidden="true" strokeWidth={1.65} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`panel-${id}`}
                      className="skill-panel grid grid-rows-[0fr] opacity-0 group-data-[open=true]:grid-rows-[1fr] group-data-[open=true]:opacity-100"
                      inert={expandedSkill !== id}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="mb-[25px] ml-20 grid grid-cols-[1.15fr_1fr] items-end gap-[10%] phone:mb-[22px] phone:ml-0 phone:block">
                          <p className="max-w-[62ch] text-[17px] leading-[1.65] text-muted">
                            {copy(`expertise.${id}.body`)}
                          </p>
                          <ul className="flex flex-wrap items-center justify-end gap-[7px] phone:mt-4 phone:justify-start">
                            {tech.map(tool => (
                              <li
                                key={tool}
                                className="rounded-sm border border-line px-2.5 py-1.5 font-mono text-[12px] leading-[1.4]"
                              >
                                {copy(`tech.${tool}`)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <FeatureWorkflow />
          <section id="experience" data-moment="letters-assemble">
            <div className="page-wrap section-layout">
              <div className="section-intro">
                <h2 className="mo-la__type section-heading" aria-label={t("experience.heading")}>
                  {copy("experience.heading")}
                </h2>
                <p className="section-copy">{copy("experience.intro")}</p>
              </div>
              <div className="grid grid-cols-3 gap-[18px] phone:grid-cols-1">
                {experience.map(({ id, Icon }) => (
                  <article
                    key={id}
                    className="glass-panel rounded-glass-card p-[clamp(18px,2.2vw,32px)] phone:p-[22px]"
                  >
                    <span className="glass-icon">
                      <Icon aria-hidden="true" strokeWidth={1.65} />
                    </span>
                    <h3 className="mt-[25px] mb-4 text-card font-medium phone:mt-4 phone:mb-0">
                      {copy(`experience.${id}.title`)}
                    </h3>
                    <p className="max-w-[34ch] text-[17px] leading-[1.65] text-muted mid:text-base phone:mt-3 phone:max-w-none phone:text-base">
                      {copy(`experience.${id}.body`)}
                    </p>
                  </article>
                ))}
              </div>
              <div>
                <a className="btn btn--primary primary-action phone:text-[13px]" href="#expertise">
                  {copy("hero.explore")}
                  <ArrowRight aria-hidden="true" strokeWidth={1.65} />
                </a>
              </div>
            </div>
          </section>
        </main>
        <footer>
          <div className="page-wrap flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-6 phone:py-4.5">
            <a href="#overview" className="group site-brand focus-visible:focus-ring">
              <BrandMark />
              {t("profile.name")}
            </a>
            <ul
              aria-label={t("social.label")}
              className="flex flex-wrap items-center gap-1 phone:order-last phone:w-full"
            >
              {profiles.map(({ name, url }) => {
                const label = t(`social.${name}`);
                const icon = (
                  <>
                    <span
                      aria-hidden="true"
                      className="size-5 bg-current"
                      style={{ mask: `url(/icons/social/${name}.svg) center / contain no-repeat` }}
                    />
                    <span className="sr-only">{label}</span>
                  </>
                );
                return (
                  <li key={name}>
                    {url ? (
                      <a className="social-icon" href={url} title={label}>
                        {icon}
                      </a>
                    ) : (
                      <span className="social-icon" title={label}>
                        {icon}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <a href="#overview" className="secondary-action phone:text-[13px]">
              {copy("nav.top")}
              <ArrowUp aria-hidden="true" strokeWidth={1.65} />
            </a>
          </div>
        </footer>
      </div>
      <Script src="/assets/motion/motion.js" type="module" strategy="afterInteractive" />
      <Script src="/assets/moments/moments.js" type="module" strategy="afterInteractive" />
    </>
  );
}
