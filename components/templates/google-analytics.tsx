"use client";

import Script from "next/script";
import { useEffect } from "react";
import type { Locale } from "@/i18n";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      name: "portfolio_click",
      params: { action: string; target: string; locale: Locale },
    ) => void;
  }
}

export function GoogleAnalytics({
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
        window.gtag?.("event", "portfolio_click", { action, target, locale });
      }
    }

    // Capture before a handler can close a menu or a link can navigate away.
    document.addEventListener("click", trackClick, true);
    return () => document.removeEventListener("click", trackClick, true);
  }, [locale]);

  return (
    <>
      <Script id="portfolio-ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          window.gtag('config', ${JSON.stringify(measurementId)});
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
    </>
  );
}
