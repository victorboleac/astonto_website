import type { Config } from "tailwindcss";

/** Astonto design tokens. Plain paper, dark ink, one blue for actions. */
const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        panel: "#F1F3F5",
        /** The sky behind the paper in the hero. */
        mist: "#E6ECFA",
        ink: "#0E1116",
        slate: "#4D5460",
        line: { DEFAULT: "#D5D9E0", strong: "#868E9B" },
        blue: { DEFAULT: "#2450E0", deep: "#1B3FB8", tint: "#C9D5FF" },
        /** Highlighter yellow, for the announcement bar and marked words. Always with ink text. */
        sun: "#FFDA4A",
        cut: { DEFAULT: "#B42C23", soft: "#FCEBE9" },
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      maxWidth: { page: "1160px" },
    },
  },
  plugins: [],
};
export default config;
