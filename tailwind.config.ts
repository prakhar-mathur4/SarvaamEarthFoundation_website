import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0b6f1f",
          dark: "#085518",
          // Light tint for brand-coloured text on dark photos (the base green is unreadable there).
          light: "#B4E89B",
        },
        ivory: "#FDFAF3",
        warm: "#F5EFE4",
        ink: "#1A1A1A",
        mute: "#5C5C5C",
        accent: "#1F6B4A",
        line: "#E8E0CF",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(3rem, 6vw, 6rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        hero: ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1.08", letterSpacing: "-0.015em" }],
      },
      maxWidth: {
        container: "1280px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        fadeInUp: "fadeInUp 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
