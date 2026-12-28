import type { Config } from "tailwindcss";

// These colours come from CSS variables in globals.css, which hold the light and dark themes.
const surface = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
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
        gold: surface("gold"), // gold text, for the brand and Nabla-X only
        page: surface("page"),
        wash: surface("wash"),
        card: surface("card"),
        night: surface("night"),
        brand: {
          // Gold is the brand, green is money and actions, coral is a problem to fix.
          dark: "#0D1B2E",
          darker: "#070D16",
          gold: "#D4AF37",
          green: "#3ECF6B",
          mint: "#7FE8A3",
          coral: "#F2785C",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "Menlo", "monospace"],
        display: ["var(--font-archivo)", "var(--font-archivo-rupee)", "var(--font-geist-sans)", "sans-serif"],
      },
      borderRadius: { lg: "0.625rem", xl: "0.875rem", "2xl": "1.25rem", "3xl": "1.75rem" },
      boxShadow: {
        soft: "0 1px 2px rgb(10 33 56 / 0.05), 0 12px 32px -12px rgb(10 33 56 / 0.14)",
        lift: "0 2px 4px rgb(10 33 56 / 0.05), 0 40px 80px -32px rgb(10 33 56 / 0.35)",
      },
      animation: {
        flag: "flag 0.5s ease-out both",
        arrive: "arrive 0.6s cubic-bezier(.2,.8,.2,1) both",
      },
      keyframes: {
        flag: { from: { backgroundColor: "transparent" } },
        arrive: { from: { opacity: "0", scale: "0.97" } },
      },
    },
  },
  plugins: [],
};
export default config;
