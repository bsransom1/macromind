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
        bg: "#080810",
        surface: "#0F0F1E",
        surface2: "#161628",
        surface3: "#1C1C35",
        mint: "#00FFB2",
        mintDim: "#00FFB220",
        violet: "#7B61FF",
        violetDim: "#7B61FF15",
        textPrimary: "#F0F0FF",
        textMuted: "#6B7280",
        textDim: "#3D3D55",
        danger: "#FF4D4D",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(0,255,178,0.12)",
        glowMd: "0 0 32px rgba(0,255,178,0.20)",
        glowStrong: "0 0 48px rgba(0,255,178,0.32)",
        violet: "0 0 24px rgba(123,97,255,0.20)",
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
