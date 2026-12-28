import { PortfolioHome } from "@/components/templates/portfolio-home";
import { homeMetadata } from "@/i18n/home-metadata";

export const metadata = homeMetadata("vi");

export default function Page() {
  return <PortfolioHome locale="vi" />;
}
