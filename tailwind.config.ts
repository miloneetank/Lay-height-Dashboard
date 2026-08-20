import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0F172A",
          secondary: "#111827",
          light: "#F1F5F9",
          "light-secondary": "#E2E8F0",
        },
        card: {
          DEFAULT: "#1E293B",
          light: "#FFFFFF",
        },
        accent: {
          blue: "#2563EB",
          success: "#10B981",
          warning: "#F59E0B",
          danger: "#EF4444",
        },
        ink: {
          DEFAULT: "#F8FAFC",
          secondary: "#CBD5E1",
          light: "#0F172A",
          "light-secondary": "#475569",
        },
        line: {
          DEFAULT: "#334155",
          light: "#CBD5E1",
        },
      },
      fontFamily: {
        heading: ["Poppins", "system-ui", "sans-serif"],
        number: ["Space Grotesk", "ui-monospace", "monospace"],
        body: ["Inter", "system-ui", "sans-serif"],
        label: ["Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.28)",
        "glass-sm": "0 4px 16px 0 rgba(0, 0, 0, 0.2)",
        glow: "0 0 24px 0 rgba(37, 99, 235, 0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        "count-up": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-slow": "pulse-slow 2.4s ease-in-out infinite",
        shimmer: "shimmer 2s infinite linear",
        "count-up": "count-up 0.4s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-up": "slide-up 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
