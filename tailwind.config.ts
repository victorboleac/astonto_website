import type { Config } from "tailwindcss";

/** Astonto design tokens. Plain paper, dark ink, a dark opening, one green for actions. */
const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        panel: "#F1F3F5",
        ink: "#0E1116",
        slate: "#4D5460",
        line: { DEFAULT: "#D5D9E0", strong: "#868E9B" },
        /** Header, hero and offer. `mist` is the quiet text on it. */
        night: { DEFAULT: "#1A212E", mist: "#AEB8C7" },
        /** Dark enough for white button text to pass WCAG AA. `bright` is for text on night. */
        green: { DEFAULT: "#38792B", deep: "#2B5F21", bright: "#85CF6E" },
        cut: { DEFAULT: "#B42C23", soft: "#FCEBE9" },
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      maxWidth: { page: "1160px" },
    },
  },
  plugins: [],
};
export default config;
