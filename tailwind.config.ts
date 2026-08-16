import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        marble: {
          50: "#FBF9F6",
          100: "#F6F2EA",
          200: "#EBE3D4",
          300: "#DCCFB6",
        },
        ink: {
          DEFAULT: "#211E1A",
          soft: "#4A453D",
        },
        charcoal: {
          deep: "#171512",
        },
        brass: {
          400: "#C29A5C",
          500: "#A87C3F",
          600: "#8B6531",
        },
        stone: {
          400: "#A39A8C",
          500: "#8B8378",
          600: "#6E675D",
        },
        oxide: {
          DEFAULT: "#6B2B1F",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        vein: "linear-gradient(115deg, transparent 40%, rgba(168,124,63,0.18) 41%, rgba(168,124,63,0.18) 41.5%, transparent 43%)",
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
