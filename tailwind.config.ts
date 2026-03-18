import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          50: "#f6f6f7",
          100: "#e2e2e4",
          200: "#c4c4c8",
          300: "#9f9fa5",
          400: "#7b7b82",
          500: "#606067",
          600: "#4d4d53",
          700: "#404045",
          800: "#36363a",
          900: "#1f1f22",
          950: "#141416",
        },
        accent: {
          DEFAULT: "#0d9488",
          light: "#14b8a6",
          dark: "#0f766e",
        },
      },
    },
  },
  plugins: [],
};

export default config;
