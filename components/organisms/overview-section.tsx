import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { LocalizedText } from "@/components/atoms/localized-text";
import { ExploreSkillsLink } from "@/components/molecules/explore-skills-link";
import { sitePath } from "@/i18n/routes";
import { homeSection } from "@/lib/portfolio/home-sections";

const stack = [
  { id: "javascript", icon: "javascript" },
  { id: "typescript", icon: "typescript" },
  { id: "react", icon: "react" },
  { id: "next", icon: "nextjs" },
  { id: "node", icon: "nodejs" },
] as const;

export function OverviewSection() {
  return (
    <section id={homeSection.overview} className="hero relative" data-enter>
      <div className="page-wrap flex min-h-[calc(100svh-var(--site-header-height))] flex-col justify-center gap-[clamp(24px,5vh,54px)] py-[clamp(35px,7vh,85px)] phone:min-h-0 phone:gap-5 phone:pt-8 phone:pb-5.5 tall-phone:gap-3.5 tall-phone:pt-6 tall-phone:pb-4.5">
        <div className="grid grid-cols-2 grid-rows-[auto_auto] items-end gap-x-[4%] gap-y-6 tablet:gap-x-[2%] tablet:gap-y-5 phone:grid-cols-1 phone:gap-4.5 tall-phone:gap-3">
          <h1 className="self-end text-display font-medium tablet:text-[clamp(52px,8.5vw,76px)] phone:text-[clamp(57px,15.8vw,90px)]">
            <LocalizedText messageKey="hero.title" />{" "}
            <em className="block font-normal text-accent not-italic">
              <LocalizedText messageKey="hero.emphasis" />
            </em>
          </h1>
          <div className="col-start-1 row-start-2 max-w-[43ch] self-start pb-0.75 tablet:max-w-none phone:max-w-none">
            <p className="text-[clamp(18px,1.42vw,21px)] leading-[1.47] tracking-[-0.023em] wide-copy:text-[17px] tablet:text-[20px] phone:text-[18px]">
              <LocalizedText messageKey="hero.intro" />
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5.5 mid:gap-3.5 phone:mt-5.5 phone:gap-2.5 compact:gap-2 phone:[&>a]:flex-1 phone:[&>a]:whitespace-nowrap compact:[&>a]:px-2">
              <ExploreSkillsLink />
              <a
                className="secondary-action phone:glass-action phone:rounded-glass phone:text-[13px]"
                href={`#${homeSection.experience}`}
              >
                <LocalizedText messageKey="hero.experience" />
                <ChevronDown aria-hidden="true" strokeWidth={1.65} />
              </a>
            </div>
          </div>
          <div
            className="group relative isolate col-start-2 row-span-2 row-start-1 grid place-items-center self-center before:absolute before:inset-[10%_-3%] before:-z-1 before:rounded-[50%] before:border before:border-glass-rim before:transform-[rotate(-23deg)_scaleY(0.69)] phone:col-start-1 phone:row-span-1 phone:row-start-3 phone:w-[min(81%,340px)] phone:justify-self-center tall-phone:w-[min(74%,300px)]"
            data-visual
          >
            <picture className="block w-[min(100%,520px)] motion-safe:animate-sculpture">
              <source
                media="(max-width: 680px)"
                srcSet={sitePath("/art/liquid-braces-small.webp")}
              />
              <Image
                className="h-auto w-full drop-shadow-sculpture motion-safe:transition-transform motion-safe:duration-(--motion-sculpture-hover) motion-safe:ease-sculpture motion-safe:group-hover:transform-[translateY(-7px)_rotate(2deg)]"
                src={sitePath("/art/liquid-braces.webp")}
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
        <div className="glass-panel flex min-h-20.5 items-center gap-[5%] rounded-glass-strip px-[clamp(16px,2.5vw,36px)] py-5 phone:flex-col phone:items-start phone:gap-3">
          <span className="text-[12px] whitespace-nowrap text-muted">
            <LocalizedText messageKey="stack.label" />
          </span>
          <ul className="flex flex-1 items-center justify-between gap-5 tablet:flex-wrap tablet:gap-3 phone:grid phone:w-full phone:grid-cols-2 phone:gap-x-3 phone:gap-y-3.5">
            {stack.map(({ id, icon }) => (
              <li
                key={id}
                className="flex items-center gap-2.5 text-[18px] font-medium tracking-[-0.035em] mid:gap-1.5 mid:text-[15px] phone:text-[14px]"
              >
                <Image
                  className={`aspect-square h-auto w-[clamp(28px,2.6vw,42px)] phone:w-5.5 ${id === "next" ? "rounded-full outline outline-muted" : ""}`}
                  src={sitePath(`/assets/icons/${icon}.svg`)}
                  width={24}
                  height={24}
                  alt=""
                  unoptimized
                />
                <LocalizedText messageKey={`tech.${id}`} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
