import { renderSocialCard } from "@/lib/portfolio/render-social-card";

export const dynamic = "force-static";

export function GET() {
  return renderSocialCard("vi");
}
