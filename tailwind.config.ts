import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./styles/**/*.{css}"],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: "#2234a6", dark: "#17257a", light: "#5060d6" } },
      boxShadow: { 'elev': '0 10px 30px rgba(0,0,0,.45)' }
    }
  },
  plugins: [],
} satisfies Config;
