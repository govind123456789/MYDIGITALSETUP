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
        accent: surface("accent"), // gold that stays readable on the surface it sits on
        page: "#F6F8F5",
        wash: "#E8EEE8",
        card: "#FFFFFF",
        night: "#0C1F19",
        brand: {
          dark: "#0C1F19",
          darker: "#081712",
          gold: "#D4AF37", // shared with Nabla-X
          goldLight: "#F1D97B",
          green: "#3ECF6B",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "Menlo", "monospace"],
        display: ["var(--font-archivo)", "var(--font-archivo-rupee)", "var(--font-geist-sans)", "sans-serif"],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
