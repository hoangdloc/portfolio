import type { Metadata } from "next";
import { SiteHeader } from "@/components/organisms/site-header";
import { defaultLocale, translate } from "@/i18n";
import { LocaleProvider } from "@/i18n/locale-provider";
import { heroBootstrap } from "@/portfolio/hero-bootstrap";
import { defaultTheme, themeBootstrap } from "@/preferences/theme";
import "./globals.css";

const title = translate(defaultLocale, "meta.title");
const description = translate(defaultLocale, "meta.description");

export const metadata: Metadata = {
  title,
  description,
  other: { "page-type": "software", "site-kind": "software" },
  openGraph: {
    title,
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={defaultLocale}
      data-theme={defaultTheme}
      data-type="software"
      data-radius="soft"
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <script>{heroBootstrap + themeBootstrap}</script>
      </head>
      <body>
        <LocaleProvider>
          <SiteHeader />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
