import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        cream: "var(--cream)",
        "cream-deep": "var(--cream-deep)",
        "cream-light": "var(--cream-light)",
        vermilion: "var(--vermilion)",
        orange: "var(--orange)",
        gold: "var(--gold)",
        brown: "var(--brown)",
        "bg-dark": "var(--bg-dark)",
        wood: "var(--wood)",
        lamp: "var(--lamp)",
        "lamp-warm": "var(--lamp-warm)",
      },
      fontFamily: {
        serif: ["var(--font-noto-serif-kr)", "Noto Serif KR", "serif"],
        display: ["var(--font-display)", "Nanum Myeongjo", "serif"],
      },
      letterSpacing: {
        "wide-kr": "0.04em",
      },
      keyframes: {
        "lamp-sway": {
          "0%, 100%": { transform: "rotate(-1.5deg)" },
          "50%": { transform: "rotate(1.5deg)" },
        },
        "lamp-glow": {
          "0%, 100%": { opacity: "0.85", filter: "blur(8px)" },
          "50%": { opacity: "1", filter: "blur(10px)" },
        },
        "paper-drop": {
          "0%": { transform: "rotate(-8deg) translateY(40px)", opacity: "0" },
          "100%": { transform: "rotate(-1.5deg) translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "paw-rise": {
          "0%": { transform: "translateY(120%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "paw-fall": {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(120%)", opacity: "0" },
        },
        "mist-drift": {
          "0%, 100%": { transform: "translateX(0) translateY(0)", opacity: "0.45" },
          "50%": { transform: "translateX(8px) translateY(-4px)", opacity: "0.55" },
        },
      },
      animation: {
        "lamp-sway": "lamp-sway 4.5s ease-in-out infinite",
        "lamp-glow": "lamp-glow 3s ease-in-out infinite",
        "paper-drop": "paper-drop 0.6s cubic-bezier(0.65, 0, 0.35, 1) forwards",
        "fade-in": "fade-in 0.8s ease-out forwards",
        "paw-rise": "paw-rise 1.4s cubic-bezier(0.22, 0.61, 0.36, 1) forwards",
        "paw-fall": "paw-fall 1.0s cubic-bezier(0.65, 0, 0.35, 1) forwards",
        "mist-drift": "mist-drift 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
