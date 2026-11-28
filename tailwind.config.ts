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
          light: "#F5F1E8",
          alt: "#EDE7DA",
          dark: "#0B0C0E",
        },
        surface: {
          light: "#FAF7F0",
          dark: "#121417",
          elevated: "#181B20",
        },
        signal: {
          DEFAULT: "#10B981",
          dark: "#059669",
          light: "#34D399",
        },
        copper: {
          DEFAULT: "#B45309",
          light: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
