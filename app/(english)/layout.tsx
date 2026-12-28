import type { ReactNode } from "react";
import { SiteDocument } from "@/components/templates/site-document";

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
