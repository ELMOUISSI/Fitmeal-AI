/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0E12",
          soft: "#12181C",
          softer: "#1A2229",
        },
        mist: {
          DEFAULT: "#F4F6F5",
          soft: "#FFFFFF",
          softer: "#E8ECEA",
        },
        sprout: {
          DEFAULT: "#2BD4A0",
          dim: "#1FA37B",
          glow: "#7FF0CE",
        },
        citrus: {
          DEFAULT: "#FF9F45",
          dim: "#E67E22",
        },
        violet: {
          DEFAULT: "#6C8CFF",
          dim: "#4C63D2",
        },
        coral: {
          DEFAULT: "#FF6B7A",
          dim: "#E24E5E",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        xl2: "1.25rem",
        "3xl": "1.75rem",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(43, 212, 160, 0.35)",
        card: "0 8px 30px rgba(0,0,0,0.12)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
