import { ImageResponse } from "next/og";
import { socialCard } from "@/lib/portfolio/social-card";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        justifyContent: "center",
        flexDirection: "column",
        paddingLeft: 86,
        background: "linear-gradient(120deg, #111112 55%, #402219)",
        color: "#faf8f6",
      }}
    >
      <div style={{ display: "flex", fontSize: 77 }}>Loc Hoang Dinh</div>
      <div style={{ display: "flex", fontSize: 40, color: "#ffc096" }}>
        JavaScript Engineer
      </div>
      <svg
        aria-hidden="true"
        width="234"
        height="234"
        viewBox="0 0 36 36"
        style={{ position: "absolute", right: 86, top: 198 }}
      >
        <path d="m4 19 14 8 14-8v6l-14 8-14-8Z" fill="#bd410f" />
        <path d="m4 11 14 8 14-8v6l-14 8-14-8Z" fill="#ff792e" />
        <path d="m4 9 14-8 14 8-14 8Z" fill="#ffc096" />
      </svg>
    </div>,
    { width: socialCard.width, height: socialCard.height },
  );
}
