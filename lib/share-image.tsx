import { ImageResponse } from "next/og";
import { siteConfig } from "@config/site";
import { sentences } from "@content/pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when a page is shared: the headline and who it is for. */
export function shareImage(headline: string, eyebrow: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FFFFFF", color: "#0E1116", padding: 72 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 36, fontWeight: 700 }}>
          <div>Astonto</div>
          <div style={{ fontSize: 30, color: "#4D5460" }}>{siteConfig.tagline}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
          {sentences(headline).map((s) => (
            <div key={s}>{s}</div>
          ))}
        </div>
        <div style={{ fontSize: 30, color: "#2450E0" }}>{eyebrow}</div>
      </div>
    ),
    size
  );
}
