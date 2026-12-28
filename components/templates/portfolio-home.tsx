import Script from "next/script";
import { ExperienceSection } from "@/components/organisms/experience-section";
import { ExpertiseSection } from "@/components/organisms/expertise-section";
import { FeatureWorkflow } from "@/components/organisms/feature-workflow";
import { OverviewSection } from "@/components/organisms/overview-section";
import { SiteFooter } from "@/components/organisms/site-footer";
import { HomeTemplate } from "@/components/templates/home-template";
import { defaultLocale, type Locale, translate } from "@/i18n";
import { sitePath } from "@/i18n/routes";
import { homeUrl, siteUrl } from "@/lib/portfolio/site-url";
import { portraitPath } from "@/lib/portfolio/social-card";
import { socialProfiles } from "@/lib/portfolio/social-profiles";

export function PortfolioHome({ locale }: { locale: Locale }) {
  const profileUrl = homeUrl(defaultLocale);
  const sameAs = socialProfiles
    .map(({ url }) => url)
    .filter(
      (url): url is string =>
        !!url && /^https?:\/\//i.test(url) && URL.canParse(url),
    );
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: homeUrl(locale),
    inLanguage: locale,
    name: translate(locale, "meta.title"),
    description: translate(locale, "meta.description"),
    mainEntity: {
      "@type": "Person",
      "@id": profileUrl ? `${profileUrl}#person` : undefined,
      name: "Loc Hoang Dinh",
      alternateName: translate(locale, "profile.name"),
      jobTitle: translate(locale, "profile.role"),
      image: siteUrl(portraitPath),
      url: profileUrl,
      sameAs: sameAs.length ? sameAs : undefined,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Escape HTML delimiters before embedding JSON-LD.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <HomeTemplate footer={<SiteFooter />}>
        <OverviewSection locale={locale} />
        <ExpertiseSection />
        <FeatureWorkflow />
        <ExperienceSection />
      </HomeTemplate>
      <Script
        src={sitePath("/assets/motion/motion.js")}
        type="module"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </>
  );
}
