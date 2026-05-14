/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0F4C9F",
          blueDark: "#0A3A7A",
          blueLight: "#3B82F6",
          green: "#22A06B",
          greenDark: "#178055",
          greenLight: "#4ADE80",
          ink: "#0B1B33",
          mist: "#F4F8FF",
        },
      },
      fontFamily: {
        display: ["Poppins", "Noto Sans Tamil", "system-ui", "sans-serif"],
        sans: ["Inter", "Noto Sans Tamil", "system-ui", "sans-serif"],
        tamil: ["Noto Sans Tamil", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(15,76,159,.25)",
        glow: "0 0 0 6px rgba(34,160,107,.15)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 1px 1px, rgba(15,76,159,.12) 1px, transparent 0)",
        "brand-gradient":
          "linear-gradient(135deg,#0F4C9F 0%,#1E63C9 45%,#22A06B 100%)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(.8)", opacity: ".8" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseRing: "pulseRing 2.4s cubic-bezier(.4,0,.6,1) infinite",
        marquee: "marquee 28s linear infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
