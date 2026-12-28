import type { ReactNode } from "react";

export function PrimaryLink({
  href,
  children,
  tracking,
}: {
  href: string;
  children: ReactNode;
  tracking?: { action: string; target: string };
}) {
  return (
    <a
      className="btn btn--primary primary-action phone:text-[13px]"
      href={href}
      data-ga-action={tracking?.action}
      data-ga-target={tracking?.target}
    >
      {children}
    </a>
  );
}
