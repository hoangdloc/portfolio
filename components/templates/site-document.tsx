import type { ReactNode } from "react";
import { SiteHeader } from "@/components/organisms/site-header";
import { PortfolioAnalytics } from "@/components/templates/google-analytics";
import type { Locale } from "@/i18n";
import { LocaleProvider } from "@/i18n/locale-provider";
import { sitePath } from "@/i18n/routes";
import { heroBootstrap } from "@/lib/portfolio/hero-bootstrap";
import { defaultTheme, themeBootstrap } from "@/lib/preferences/theme";
import "@/app/globals.css";
import Head from "next/head";

export function SiteDocument({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const isValidMeasurementId =
    !!measurementId && /^G-[A-Z0-9]+$/.test(measurementId);

  return (
    <html
      lang={locale}
      data-theme={defaultTheme}
      data-type="software"
      data-radius="soft"
      suppressHydrationWarning
    >
      <Head>
        <link rel="stylesheet" href={sitePath("/assets/motion/motion.css")} />
        <script>{heroBootstrap + themeBootstrap}</script>
      </Head>
      <body>
        <LocaleProvider locale={locale}>
          <SiteHeader />
          {children}
        </LocaleProvider>
        {isValidMeasurementId && (
          <PortfolioAnalytics measurementId={measurementId} locale={locale} />
        )}
      </body>
    </html>
  );
}
