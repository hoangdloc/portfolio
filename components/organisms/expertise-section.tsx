"use client";

import { AppWindow, Database, ShieldCheck, Smartphone } from "lucide-react";
import { useState } from "react";
import { SectionIntro } from "@/components/molecules/section-intro";
import { SkillRow } from "@/components/molecules/skill-row";
import { homeSection } from "@/lib/portfolio/home-sections";

const skills = [
  {
    id: "web",
    Icon: AppWindow,
    tech: ["react", "next", "typescript", "query"],
  },
  {
    id: "mobile",
    Icon: Smartphone,
    tech: ["native", "typescript", "redux", "jest"],
  },
  { id: "data", Icon: Database, tech: ["node", "nest", "rest", "postgres"] },
  { id: "quality", Icon: ShieldCheck, tech: ["jest", "vitest", "playwright"] },
] as const;

type Skill = (typeof skills)[number];

export function ExpertiseSection() {
  const [expandedSkill, setExpandedSkill] = useState<Skill["id"] | null>(
    skills[0].id,
  );

  function toggleSkill(id: Skill["id"]) {
    setExpandedSkill((current) => (current === id ? null : id));
  }

  return (
    <section id={homeSection.expertise}>
      <div className="page-wrap section-layout">
        <SectionIntro section={homeSection.expertise} />
        <div className="glass-panel rounded-glass px-[clamp(15px,2.4vw,34px)]">
          {skills.map((skill) => (
            <SkillRow
              key={skill.id}
              id={skill.id}
              icon={skill.Icon}
              titleKey={`expertise.${skill.id}.title`}
              descriptionKey={`expertise.${skill.id}.body`}
              technologyKeys={skill.tech.map((tool) => `tech.${tool}` as const)}
              expanded={expandedSkill === skill.id}
              onToggle={() => toggleSkill(skill.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
