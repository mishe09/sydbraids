import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1C1410",
        canvas: "#F3EAD9",
        canvasDeep: "#EADFC9",
        wine: "#6E1630",
        wineDeep: "#4E0F22",
        copper: "#A15A2C",
        gold: "#C89B4C",
        soft: "#5B4C41",
        card: "#FBF7EF",
        line: "rgba(28,20,16,0.14)",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      maxWidth: {
        app: "520px",
      },
    },
  },
  plugins: [],
};

export default config;
