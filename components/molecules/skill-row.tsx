import { type LucideIcon, Minus, Plus } from "lucide-react";
import { GlassIcon } from "@/components/atoms/glass-icon";
import { LocalizedText } from "@/components/atoms/localized-text";
import type { TranslationKey } from "@/i18n";

export function SkillRow({
  id,
  icon,
  titleKey,
  descriptionKey,
  technologyKeys,
  expanded,
  onToggle,
}: {
  id: string;
  icon: LucideIcon;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  technologyKeys: readonly TranslationKey[];
  expanded: boolean;
  onToggle: () => void;
}) {
  const panelId = `panel-${id}`;

  return (
    <div
      className="group border-t border-line first:border-t-0"
      data-open={expanded}
    >
      <h3 className="text-card font-medium">
        <button
          className="flex min-h-22.5 w-full cursor-pointer items-center gap-5.5 py-4 pr-1.5 text-start ui-transition hover:text-accent focus-visible:focus-ring phone:min-h-18.5 phone:gap-3"
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <GlassIcon icon={icon} className="shrink-0" />
          <LocalizedText messageKey={titleKey} />
          <span className="ml-auto text-muted ui-transition group-hover:text-accent [&>svg]:size-4.5 group-data-[open=true]:[&>svg:first-child]:hidden group-data-[open=false]:[&>svg:last-child]:hidden">
            <Plus aria-hidden="true" strokeWidth={1.65} />
            <Minus aria-hidden="true" strokeWidth={1.65} />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        className="skill-panel grid grid-rows-[0fr] opacity-0 group-data-[open=true]:grid-rows-[1fr] group-data-[open=true]:opacity-100"
        inert={!expanded}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mb-6.25 ml-20 grid grid-cols-[1.15fr_1fr] items-end gap-[10%] phone:mb-5.5 phone:ml-0 phone:block">
            <p className="max-w-[62ch] text-[17px] leading-[1.65] text-muted">
              <LocalizedText messageKey={descriptionKey} />
            </p>
            <ul className="flex flex-wrap items-center justify-end gap-1.75 phone:mt-4 phone:justify-start">
              {technologyKeys.map((tool) => (
                <li
                  key={tool}
                  className="rounded-sm border border-line px-2.5 py-1.5 font-mono text-[12px] leading-[1.4]"
                >
                  <LocalizedText messageKey={tool} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
