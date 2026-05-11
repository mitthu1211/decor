import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B1F5C",
        accent: "#D4A017",
        rose: "#C2185B",
        ivory: "#F9F4EA"
      },
      boxShadow: {
        glow: "0 10px 40px rgba(212, 160, 23, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
