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
          DEFAULT: "#071D49",
          light: "#0A2A66",
          dark: "#041334",
        },
        royal: {
          DEFAULT: "#0057B8",
          light: "#3A86D9",
        },
        gold: {
          DEFAULT: "#FF7900",
          light: "#FFAB40",
          muted: "#C25A00",
        },
        offwhite: "#F2F6FC",
        ink: "#071D49",
        champagne: { DEFAULT: "#FF7900", light: "#FFAB40", dark: "#C25A00" },
        azure: { DEFAULT: "#0057B8", light: "#3A86D9", deep: "#071D49" },
        ivory: "#F2F6FC",
        charcoal: "#071D49",
        dr: { ink: "#0B2B33", teal: "#0F5C63", mint: "#E3F0EC", ivory: "#FAF7F2", line: "#E4E1DA", gold: "#C9A46A" },
      },
      fontFamily: {
        heading: ["var(--font-display)", "Manrope Variable", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "Inter Variable", "system-ui", "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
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
