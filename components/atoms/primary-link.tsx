import type { ReactNode } from "react";

export function PrimaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      className="btn btn--primary primary-action phone:text-[13px]"
      href={href}
    >
      {children}
    </a>
  );
}
