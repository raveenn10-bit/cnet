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
        navy: {
          DEFAULT: "#071B35",
          light: "#0D2B52",
          dark: "#041124",
        },
        royal: {
          DEFAULT: "#1565C0",
          light: "#2E8BEA",
        },
        gold: {
          DEFAULT: "#C9A961",
          light: "#E6D3A3",
          muted: "#9A7B3F",
        },
        offwhite: "#F8FAFC",
        ink: "#060E22",
        champagne: { DEFAULT: "#C9A961", light: "#E6D3A3", dark: "#9A7B3F" },
        azure: { DEFAULT: "#1565C0", light: "#2E8BEA", deep: "#0B3D91" },
        ivory: "#F7F3EA",
        charcoal: "#101828",
      },
      fontFamily: {
        heading: ["var(--font-display)", "Manrope Variable", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "Inter Variable", "system-ui", "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        ui: ["Manrope Variable", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 20px 50px -20px rgba(7, 27, 53, 0.14)",
        glass: "0 8px 32px rgba(7, 27, 53, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
