import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050508",
          surface: "#0D0D1A",
          elevated: "#13131F",
        },
        primary: {
          DEFAULT: "#00D4FF",
          dim: "rgba(0, 212, 255, 0.15)",
          glow: "rgba(0, 212, 255, 0.5)",
        },
        secondary: {
          DEFAULT: "#FFD700",
          dim: "rgba(255, 215, 0, 0.15)",
          glow: "rgba(255, 215, 0, 0.5)",
        },
        accent: {
          DEFAULT: "#6B21A8",
          dim: "rgba(107, 33, 168, 0.15)",
          glow: "rgba(107, 33, 168, 0.5)",
        },
        muted: "#94A3B8",
      },
      fontFamily: {
        display: ["Orbitron", "monospace"],
        body: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)",
        "hero-radial":
          "radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.12) 0%, transparent 70%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(13,13,26,0.95) 0%, rgba(5,5,8,0.95) 100%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        "glitch-1": "glitch-1 4s infinite",
        "glitch-2": "glitch-2 4s infinite",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.8s ease-out forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "border-glow": "border-glow 2s ease-in-out infinite",
        "scan-line": "scan-line 4s linear infinite",
        "lightning-bolt": "lightning-bolt 0.3s ease-out",
        "count-up": "count-up 0.5s ease-out",
      },
      keyframes: {
        "glitch-1": {
          "0%, 85%, 100%": { clipPath: "inset(0 0 100% 0)", transform: "translate(0)" },
          "87%": { clipPath: "inset(10% 0 60% 0)", transform: "translate(-3px, 1px)" },
          "89%": { clipPath: "inset(40% 0 20% 0)", transform: "translate(3px, -1px)" },
          "91%": { clipPath: "inset(70% 0 5% 0)", transform: "translate(-2px)" },
          "93%": { clipPath: "inset(0 0 100% 0)", transform: "translate(0)" },
        },
        "glitch-2": {
          "0%, 83%, 100%": { clipPath: "inset(0 0 100% 0)", transform: "translate(0)" },
          "85%": { clipPath: "inset(25% 0 50% 0)", transform: "translate(3px)" },
          "87%": { clipPath: "inset(55% 0 15% 0)", transform: "translate(-3px, 2px)" },
          "89%": { clipPath: "inset(80% 0 2% 0)", transform: "translate(2px, -2px)" },
          "91%": { clipPath: "inset(0 0 100% 0)", transform: "translate(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-12px) rotate(1deg)" },
          "66%": { transform: "translateY(-6px) rotate(-1deg)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "border-glow": {
          "0%, 100%": { borderColor: "rgba(0,212,255,0.15)" },
          "50%": { borderColor: "rgba(0,212,255,0.55)" },
        },
        "scan-line": {
          "0%": { top: "-2px" },
          "100%": { top: "100%" },
        },
        "lightning-bolt": {
          "0%": { opacity: "0", transform: "scaleY(0) scaleX(0)" },
          "50%": { opacity: "1", transform: "scaleY(1) scaleX(1)" },
          "100%": { opacity: "0", transform: "scaleY(1) scaleX(1)" },
        },
        "count-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      boxShadow: {
        "glow-primary": "0 0 20px rgba(0,212,255,0.35), 0 0 60px rgba(0,212,255,0.08)",
        "glow-secondary": "0 0 20px rgba(255,215,0,0.35), 0 0 60px rgba(255,215,0,0.08)",
        "glow-accent": "0 0 20px rgba(107,33,168,0.35), 0 0 60px rgba(107,33,168,0.08)",
        card: "0 4px 30px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
