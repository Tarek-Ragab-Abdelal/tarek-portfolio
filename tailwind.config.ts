import type { Config } from "tailwindcss";

// "Signal trace" palette: an ink-tinted neutral ramp with one phosphor-amber accent.
// Surfaces stay neutral; the accent marks the primary action, the live trace and little else.
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.md"
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem" },
      screens: { "2xl": "1120px" }
    },
    extend: {
      colors: {
        deep: "#07080d",
        bg: "#0b0d14",
        surface: "#11141c",
        raised: "#1a1e28",
        line: "#1f232d",
        ink: "#eef0f5",
        soft: "#a3a9b8",
        muted: "#7a8296",
        accent: {
          DEFAULT: "#f2a93b",
          dim: "#b9802c"
        }
      },
      fontFamily: {
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"]
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};

export default config;
