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
        primary: {
          DEFAULT: "#2982BA",
          50: "#E8F3F9",
          100: "#D1E7F3",
          200: "#A3CFE7",
          300: "#75B7DB",
          400: "#479FCF",
          500: "#2982BA",
          600: "#216895",
          700: "#194E70",
          800: "#10344A",
          900: "#081A25",
        },
        secondary: {
          DEFAULT: "#FFAD00",
          50: "#FFF5E0",
          100: "#FFEBC2",
          200: "#FFD885",
          300: "#FFC547",
          400: "#FFB10A",
          500: "#FFAD00",
          600: "#CC8A00",
          700: "#996800",
          800: "#664500",
          900: "#332300",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
