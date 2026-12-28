import type { Config } from "tailwindcss";

// Text and line colours come from CSS variables in globals.css, which flip on dark surfaces.
const surface = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: surface("ink"),
        muted: surface("muted"),
        line: surface("line"),
        accent: surface("accent"), // green that stays readable on the surface it sits on
        page: "#FFFFFF",
        wash: "#F2F6FA",
        card: "#FFFFFF",
        night: "#0F2E4C",
        brand: {
          // All four come from the logo.
          dark: "#0F2E4C",
          darker: "#0A2138",
          green: "#3ECF6B",
          mint: "#7FE8A3",
          amber: "#F5B942",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "Menlo", "monospace"],
        display: ["var(--font-archivo)", "var(--font-archivo-rupee)", "var(--font-geist-sans)", "sans-serif"],
      },
      borderRadius: { xl: "0.75rem", "2xl": "0.875rem" },
      animation: {
        flag: "flag 0.5s ease-out both",
      },
      keyframes: {
        flag: { from: { backgroundColor: "transparent" } },
      },
    },
  },
  plugins: [],
};
export default config;
