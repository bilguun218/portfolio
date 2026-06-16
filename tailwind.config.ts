import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#03030a",
        foreground: "#f7f8ff",
        obsidian: "#050512",
        carbon: "#0b0c16",
        "neon-purple": "#b448ff",
        "neon-blue": "#3aa9ff",
        "neon-cyan": "#39f6ff",
        "neon-pink": "#ff4fd8",
        platinum: "#dfe7ff",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(180, 72, 255, 0.34), 0 0 48px rgba(58, 169, 255, 0.2)",
        "glow-lg": "0 0 48px rgba(180, 72, 255, 0.45), 0 0 90px rgba(58, 169, 255, 0.28)",
        "inner-glow": "inset 0 0 34px rgba(255, 255, 255, 0.08)",
      },
      backgroundImage: {
        "radial-hero":
          "radial-gradient(circle at 18% 18%, rgba(180,72,255,.32), transparent 32%), radial-gradient(circle at 82% 24%, rgba(58,169,255,.26), transparent 28%), radial-gradient(circle at 50% 78%, rgba(57,246,255,.12), transparent 32%)",
        "aurora":
          "linear-gradient(135deg, rgba(180,72,255,.4), rgba(58,169,255,.24), rgba(255,79,216,.22), rgba(57,246,255,.18))",
      },
      keyframes: {
        aurora: {
          "0%, 100%": { transform: "translate3d(-3%, -2%, 0) scale(1)" },
          "50%": { transform: "translate3d(3%, 2%, 0) scale(1.08)" },
        },
        scan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
      },
      animation: {
        aurora: "aurora 14s ease-in-out infinite",
        scan: "scan 4s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
