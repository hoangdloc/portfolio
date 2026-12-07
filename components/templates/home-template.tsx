import type { ReactNode } from "react";
import { PortfolioSurface } from "./portfolio-surface";

export function HomeTemplate({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <PortfolioSurface>
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      {footer}
    </PortfolioSurface>
  );
}
