/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // GENZWAY KINETIC palette — high-contrast minimalism.
        ink: "#0a0a0a", // deep obsidian
        paper: "#f4f4f0", // grainy off-white
        acid: "#ccff00", // electric lime — the single aggressive accent
        blaze: "#ff4f00", // vivid orange — secondary accent (used sparingly)
        smoke: "#8a8a82", // muted mid-grey for captions
      },
      fontFamily: {
        // Display: brutalist, confident. Body: clean, readable. Loaded via Fontshare.
        display: ['"Clash Display"', "Arial Narrow", "sans-serif"],
        sans: ['"Neue Montreal"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.05em",
        crush: "-0.03em",
      },
      fontSize: {
        // Fluid, clamp-driven display sizes for the massive brutalist headers.
        mega: "clamp(3.5rem, 14vw, 16rem)",
        giant: "clamp(2.75rem, 9vw, 9rem)",
        huge: "clamp(2rem, 6vw, 5.5rem)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 22s) linear infinite",
        "spin-slow": "spin-slow 4s linear infinite",
      },
    },
  },
  plugins: [],
};
