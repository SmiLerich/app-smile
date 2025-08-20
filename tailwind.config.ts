import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F14",
        card: "#131A21",
        line: "#1D2630",
        primary: "#0EA5E9",
        text: {
          DEFAULT: "#E6EDF3",
          muted: "#94A3B8"
        }
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      },
      boxShadow: {
        card: "0 10px 25px rgba(0,0,0,0.35)",
      }
    },
  },
  plugins: [],
} satisfies Config;
