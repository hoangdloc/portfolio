import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { type Locale, translate } from "@/i18n";
import { portraitPath, socialCard } from "./social-card";

export async function renderSocialCard(locale: Locale) {
  const portrait = await readFile(join(process.cwd(), "public", portraitPath));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "76px 110px 76px 76px",
        background: "linear-gradient(120deg, #111112 55%, #402219)",
        color: "#faf8f6",
      }}
    >
      <svg
        aria-hidden="true"
        width="76"
        height="76"
        viewBox="0 0 36 36"
        style={{ position: "absolute", left: 76, top: 76 }}
      >
        <path d="m4 19 14 8 14-8v6l-14 8-14-8Z" fill="#bd410f" />
        <path d="m4 11 14 8 14-8v6l-14 8-14-8Z" fill="#ff792e" />
        <path d="m4 9 14-8 14 8-14 8Z" fill="#ffc096" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 90, letterSpacing: -4 }}>
          {translate(locale, "profile.name")}
        </div>
        <div style={{ fontSize: 42, color: "#ff853e" }}>
          {translate(locale, "profile.role")}
        </div>
      </div>
      {/* biome-ignore lint/performance/noImgElement: ImageResponse embeds the JPEG directly in the static PNG. */}
      <img
        src={`data:image/jpeg;base64,${portrait.toString("base64")}`}
        alt=""
        width={400}
        height={400}
        style={{ borderRadius: "50%" }}
      />
    </div>,
    { width: socialCard.width, height: socialCard.height },
  );
}
