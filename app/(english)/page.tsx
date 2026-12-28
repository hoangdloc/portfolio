import { PortfolioHome } from "@/components/templates/portfolio-home";
import { homeMetadata } from "@/i18n/home-metadata";

export const metadata = homeMetadata("en");

export default function Page() {
  return <PortfolioHome locale="en" />;
}
