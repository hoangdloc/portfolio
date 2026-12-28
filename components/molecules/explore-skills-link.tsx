import { ArrowRight } from "lucide-react";
import { LocalizedText } from "@/components/atoms/localized-text";
import { PrimaryLink } from "@/components/atoms/primary-link";
import { homeSection } from "@/lib/portfolio/home-sections";

export function ExploreSkillsLink({
  action,
}: {
  action: "hero_cta" | "section_nav";
}) {
  return (
    <PrimaryLink
      href={`#${homeSection.expertise}`}
      tracking={{ action, target: homeSection.expertise }}
    >
      <LocalizedText messageKey="hero.explore" />
      <ArrowRight aria-hidden="true" strokeWidth={1.65} />
    </PrimaryLink>
  );
}
