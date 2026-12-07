import type { LucideIcon } from "lucide-react";

export function GlassIcon({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span className={className ? `glass-icon ${className}` : "glass-icon"}>
      <Icon aria-hidden="true" strokeWidth={1.65} />
    </span>
  );
}
