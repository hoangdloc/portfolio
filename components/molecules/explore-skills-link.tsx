import { ArrowRight } from "lucide-react";
import { LocalizedText } from "@/components/atoms/localized-text";
import { PrimaryLink } from "@/components/atoms/primary-link";
import { homeSection } from "@/lib/portfolio/home-sections";

export function ExploreSkillsLink() {
  return (
    <PrimaryLink href={`#${homeSection.expertise}`}>
      <LocalizedText messageKey="hero.explore" />
      <ArrowRight aria-hidden="true" strokeWidth={1.65} />
    </PrimaryLink>
  );
}
