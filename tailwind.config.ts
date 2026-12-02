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
          DEFAULT: "#0755A5",
          light: "#1970CA",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E6C766",
          muted: "#B69123",
        },
        offwhite: "#F8FAFC",
        charcoal: "#101828",
      },
      fontFamily: {
        heading: ["\"Cormorant Garamond\"", "Georgia", "serif"],
        sans: ["\"Montserrat Variable\"", "Montserrat", "system-ui", "sans-serif"],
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
