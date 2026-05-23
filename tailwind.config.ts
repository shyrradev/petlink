import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        petNavy: "#1B2A4A",
        petBlue: "#2563EB",
        petGold: "#F59E0B",
        petGreen: "#16A34A",
        petBg: "#F8FAFC",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(27, 42, 74, 0.14)",
        glow: "0 18px 40px rgba(37, 99, 235, 0.24)",
      },
    },
  },
  plugins: [],
};

export default config;
