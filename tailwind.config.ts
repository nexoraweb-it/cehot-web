import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#1c1210", soft: "#3a2a26" },
        cream: { DEFAULT: "#faf4e8", deep: "#f1e6d0" },
        crimson: { DEFAULT: "#8c1c2b", dark: "#5e0f1b", light: "#b3293c" },
        gold: { DEFAULT: "#c8923a", light: "#e6bd6f", dark: "#9a6d22" },
        indigo: { kilim: "#1f2a52" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 20px 50px -20px rgba(94,15,27,0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
