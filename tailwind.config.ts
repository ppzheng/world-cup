import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        apex: {
          black: "#000000",
          ink: "#08090B",
          panel: "#101113",
          "panel-soft": "#17181B",
          line: "#2B2D31",
          "line-soft": "#1F2024",
          yellow: "#FFDD3D",
          "yellow-soft": "#C6A92E",
          gold: "#D9BD72",
          mint: "#8CFFB8",
          white: "#F4F4F2",
          text: "#C8C8C2",
          muted: "#7E8087",
          disabled: "#3A3A3A",
          danger: "#E15C5C",
        },
      },
      boxShadow: {
        "apex-panel": "0 16px 48px rgba(0, 0, 0, 0.45)",
        "apex-active": "0 0 24px rgba(255, 221, 61, 0.20)",
      },
    },
  },
  plugins: [],
};

export default config;
