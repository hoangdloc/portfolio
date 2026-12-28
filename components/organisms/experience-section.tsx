import { AppWindow, Database, Smartphone } from "lucide-react";
import { ExperienceCard } from "@/components/molecules/experience-card";
import { ExploreSkillsLink } from "@/components/molecules/explore-skills-link";
import { SectionIntro } from "@/components/molecules/section-intro";
import { homeSection } from "@/lib/portfolio/home-sections";

const experience = [
  { id: "logistics", Icon: Smartphone },
  { id: "marketplace", Icon: AppWindow },
  { id: "internal", Icon: Database },
] as const;

export function ExperienceSection() {
  return (
    <section id={homeSection.experience}>
      <div className="page-wrap section-layout">
        <SectionIntro section={homeSection.experience} />
        <div className="grid grid-cols-3 gap-4.5 phone:grid-cols-1">
          {experience.map(({ id, Icon }) => (
            <ExperienceCard
              key={id}
              icon={Icon}
              titleKey={`experience.${id}.title`}
              descriptionKey={`experience.${id}.body`}
            />
          ))}
        </div>
        <div>
          <ExploreSkillsLink action="section_nav" />
        </div>
      </div>
    </section>
  );
}
