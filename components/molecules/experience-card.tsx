import type { LucideIcon } from "lucide-react";
import { GlassIcon } from "@/components/atoms/glass-icon";
import { LocalizedText } from "@/components/atoms/localized-text";
import type { TranslationKey } from "@/i18n";

export function ExperienceCard({
  icon,
  titleKey,
  descriptionKey,
}: {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}) {
  return (
    <article className="glass-panel rounded-glass-card p-[clamp(18px,2.2vw,32px)] phone:p-5.5">
      <GlassIcon icon={icon} />
      <h3 className="mt-6.25 mb-4 text-card font-medium phone:mt-4 phone:mb-0">
        <LocalizedText messageKey={titleKey} />
      </h3>
      <p className="max-w-[34ch] text-[17px] leading-[1.65] text-muted mid:text-base phone:mt-3 phone:max-w-none phone:text-base">
        <LocalizedText messageKey={descriptionKey} />
      </p>
    </article>
  );
}
