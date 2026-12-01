import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { translate } from "../i18n";
import { LocaleProvider } from "../i18n/locale-provider";
import { themeBootstrap } from "./preferences";
import "./globals.css";

export const metadata: Metadata = {
  title: translate("en", "meta.title"),
  description: translate("en", "meta.description"),
  other: { "page-type": "software", "site-kind": "software" },
  openGraph: {
    title: translate("en", "meta.title"),
    description: translate("en", "meta.description"),
    type: "website"
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-type="software"
      data-radius="soft"
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <script>{themeBootstrap}</script>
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
