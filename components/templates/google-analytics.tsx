"use client";

import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google";
import { useEffect } from "react";
import type { Locale } from "@/i18n";

export function PortfolioAnalytics({
  measurementId,
  locale,
}: {
  measurementId: string;
  locale: Locale;
}) {
  useEffect(() => {
    function trackClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      const control = event.target.closest<HTMLElement>(
        "[data-ga-action][data-ga-target]",
      );
      const action = control?.dataset.gaAction;
      const target = control?.dataset.gaTarget;
      if (action && target) {
        sendGAEvent("event", "portfolio_click", { action, target, locale });
      }
    }

    // Capture before a handler can close a menu or a link can navigate away.
    document.addEventListener("click", trackClick, true);
    return () => document.removeEventListener("click", trackClick, true);
  }, [locale]);

  return <GoogleAnalytics gaId={measurementId} />;
}
