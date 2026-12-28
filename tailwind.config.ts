import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#08080A", // text on gold and white
          darker: "#050505",
          gold: "#D4AF37",
          goldLight: "#F1D97B",
          green: "#3ECF6B", // My Digital Setups green, used in the logo
        },
        // Dark surfaces shared with the Nabla-X site.
        nx: {
          base: "#08080A",
          alt: "#0B0C0F",
          card: "#101114",
          raised: "#17181C",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "Menlo", "monospace"],
        serif: ["var(--font-serif-display)", "Georgia", "serif"],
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
