import { ImageResponse } from "next/og";

export const alt = "Astonto. Shrink the stack. Automate the rest. For accounting and bookkeeping firms.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const tiles = Array.from({ length: 24 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ECEEF1", color: "#0E1116", padding: 72, position: "relative" }}>
        <div style={{ position: "absolute", right: 60, top: 90, display: "flex", flexWrap: "wrap", width: 420, gap: 14 }}>
          {tiles.map((i) => (
            <div key={i} style={{ width: 56, height: 56, borderRadius: 12, background: i === 9 ? "#2E5BFF" : i === 16 ? "#3DD68C" : i % 5 === 2 ? "rgba(255,255,255,0.35)" : "#FFFFFF" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>Astonto</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>
            <span>Shrink the stack.</span>
            <span style={{ color: "#2E5BFF" }}>Automate the rest.</span>
          </div>
          <div style={{ fontSize: 26, color: "#5D6470" }}>For UK accounting and bookkeeping firms</div>
        </div>
      </div>
    ),
    size
  );
}
