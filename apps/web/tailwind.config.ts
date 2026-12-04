import type { Config } from "tailwindcss";

// Design tokens. The UI deliberately avoids red as a brand colour:
// red is reserved for the evidence boxes the test suite draws on screenshots.
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f7f5f0",
        surface: "#ffffff",
        ink: { DEFAULT: "#1b1a17", soft: "#3d3a34" },
        muted: "#6b665c",
        line: "#e4dfd5",
        brand: { DEFAULT: "#0f6b5c", dark: "#0a4f44", soft: "#e3f1ed" },
        sun: { DEFAULT: "#b7791f", soft: "#fbf3df" },
        danger: { DEFAULT: "#b4233c", soft: "#fbe9ec" },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["ui-serif", "Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
      },
      boxShadow: { card: "0 1px 0 rgba(27,26,23,0.04), 0 8px 24px -16px rgba(27,26,23,0.18)" },
    },
  },
  plugins: [],
} satisfies Config;
