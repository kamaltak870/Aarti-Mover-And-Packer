/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./config/**/*.{js,jsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "2rem",
        lg: "3rem",
        xl: "4rem",
        "2xl": "5rem",
      },
    },
    extend: {
      colors: {
        // "ink" is both the deep dark backdrop and the color text takes on
        // paper — printed-manifest logic carried through the whole palette.
        ink: {
          DEFAULT: "#0B0F1A",
          soft: "#131B2E",
          softer: "#1B2438",
          border: "#232B3D",
        },
        // "paper" is the light backdrop and the color text takes on ink.
        paper: {
          DEFAULT: "#F4F5F0",
          soft: "#E9EAE3",
          softer: "#DCDED5",
          border: "#D6D8CF",
        },
        // Cargo amber — the high-visibility color of cranes, hazard
        // stripes and warehouse signage. The single signature accent.
        amber: {
          50: "#FFF4E6",
          100: "#FFE3C2",
          200: "#FFC783",
          300: "#FFAB54",
          400: "#FF9B33",
          DEFAULT: "#FF8A1E",
          500: "#FF8A1E",
          600: "#E0700A",
          700: "#B85A05",
          800: "#8F4506",
          900: "#6E370A",
        },
        // Steel — route lines, sky, secondary accents.
        steel: {
          100: "#DCE6EE",
          200: "#AFC4D5",
          300: "#82A2BB",
          400: "#6C8AA3",
          DEFAULT: "#3A5A78",
          500: "#3A5A78",
          600: "#2C4660",
          700: "#1F3247",
        },
        route: {
          DEFAULT: "#2F9E6E",
          soft: "#DEF2E8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-2xl": ["5.5rem", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-xl": ["4.25rem", { lineHeight: "1.04", letterSpacing: "-0.02em" }],
        "display-lg": ["3.25rem", { lineHeight: "1.08", letterSpacing: "-0.015em" }],
        "display-md": ["2.5rem", { lineHeight: "1.12", letterSpacing: "-0.01em" }],
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgba(11,15,26,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,15,26,0.06) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, rgba(244,245,240,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,245,240,0.06) 1px, transparent 1px)",
        "amber-glow":
          "radial-gradient(60% 60% at 50% 40%, rgba(255,138,30,0.25) 0%, rgba(255,138,30,0) 70%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        premium: "0 30px 80px -25px rgba(11, 15, 26, 0.35)",
        "premium-sm": "0 12px 30px -12px rgba(11, 15, 26, 0.25)",
        "amber-glow": "0 0 0 1px rgba(255,138,30,0.25), 0 20px 40px -15px rgba(255,138,30,0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "route-pulse": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.4)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 0.8s ease forwards",
        "route-pulse": "route-pulse 2s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
