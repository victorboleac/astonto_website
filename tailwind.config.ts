import type { Config } from "tailwindcss";

/** Astonto design tokens, December 2026 relaunch: light, product-led, one blue accent. */
const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}", "./src/views/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mist: "#ECEEF1",
        panel: "#F6F7F9",
        ink: { DEFAULT: "#0E1116", soft: "#5D6470" },
        slate: "#5D6470",
        line: { DEFAULT: "#DCDFE5", strong: "#C7CBD3" },
        blue: { DEFAULT: "#2E5BFF", deep: "#1E46DB", soft: "#E7ECFF", tint: "#C9D5FF" },
        go: { DEFAULT: "#1F9D62", soft: "#DFF5E9", dot: "#3DD68C" },
        cut: { DEFAULT: "#C8372D", soft: "#FCE7E5" },
        amber: { DEFAULT: "#A15C07", tint: "#FBF1E0" },
        // Names the legal pages still use.
        navy: "#0E1116",
        muted: "#5D6470",
        surface: { DEFAULT: "#FFFFFF", soft: "#F6F7F9", tint: "#F6F7F9" },
        canvas: "#ECEEF1",
        cyan: { DEFAULT: "#2E5BFF", deep: "#2E5BFF", soft: "#E7ECFF" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { card: "20px", tile: "12px" },
      boxShadow: {
        float: "0 1px 2px rgba(14,17,22,0.04), 0 12px 32px -8px rgba(14,17,22,0.12)",
        lift: "0 2px 4px rgba(14,17,22,0.05), 0 24px 60px -12px rgba(14,17,22,0.22)",
        blue: "0 24px 60px -16px rgba(46,91,255,0.55)",
      },
      maxWidth: { page: "1240px", prose: "36rem" },
    },
  },
  plugins: [],
};
export default config;
