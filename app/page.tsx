import Script from "next/script";
import { ExperienceSection } from "@/components/organisms/experience-section";
import { ExpertiseSection } from "@/components/organisms/expertise-section";
import { FeatureWorkflow } from "@/components/organisms/feature-workflow";
import { OverviewSection } from "@/components/organisms/overview-section";
import { SiteFooter } from "@/components/organisms/site-footer";
import { HomeTemplate } from "@/components/templates/home-template";
import { DocumentMetadata } from "@/i18n/document-metadata";

export default function Home() {
  return (
    <>
      <DocumentMetadata
        titleKey="meta.title"
        descriptionKey="meta.description"
      />
      <HomeTemplate footer={<SiteFooter />}>
        <OverviewSection />
        <ExpertiseSection />
        <FeatureWorkflow />
        <ExperienceSection />
      </HomeTemplate>
      <Script
        src="/assets/motion/motion.js"
        type="module"
        strategy="afterInteractive"
      />
    </>
  );
}
