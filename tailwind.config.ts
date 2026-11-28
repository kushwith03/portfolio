import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: {
          light: "#FAFAF8",
          dark: "#0B0C0E",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#121417",
          elevated: "#181B20",
        },
        signal: {
          DEFAULT: "#10B981",
          dark: "#059669",
          light: "#34D399",
        },
        copper: {
          DEFAULT: "#D97706",
          light: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
