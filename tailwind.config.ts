import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens — see docs/DESIGN.md for rationale
        ink: "#0E1B1A",       // deep teal-black background — "screening room"
        paper: "#EFE9DC",     // warm parchment text/foreground
        amber: "#E8A33D",     // tungsten practical-light accent (primary CTA)
        record: "#C4453E",    // timeline "record" marker accent (secondary)
        line: "#2A3634",      // hairline dividers on dark
        panel: "#162423",     // slightly raised panel surface
      },
      fontFamily: {
        display: ["var(--font-cairo)", "sans-serif"],
        body: ["var(--font-tajawal)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
