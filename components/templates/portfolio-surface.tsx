"use client";

import { type ReactNode, useEffect, useRef } from "react";

const glowRanges = [
  ["top", 4, 8],
  ["middle", 36, 16],
  ["lower", 72, 16],
] as const;

export function PortfolioSurface({ children }: { children: ReactNode }) {
  const surface = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = surface.current;
    if (!element) return;

    // Keep each glow near its page margin, with a fresh placement on each visit.
    for (const [name, min, range] of glowRanges) {
      element.style.setProperty(
        `--glow-${name}`,
        `${min + Math.random() * range}%`,
      );
    }
  }, []);

  return (
    <div className="portfolio-ground" ref={surface}>
      {children}
    </div>
  );
}
