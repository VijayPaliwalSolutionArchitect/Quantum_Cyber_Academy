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
          950: "rgb(var(--qca-navy-950) / <alpha-value>)",
          900: "rgb(var(--qca-navy-900) / <alpha-value>)",
          850: "rgb(var(--qca-navy-850) / <alpha-value>)",
          800: "rgb(var(--qca-navy-800) / <alpha-value>)",
          750: "rgb(var(--qca-navy-750) / <alpha-value>)",
          700: "rgb(var(--qca-navy-700) / <alpha-value>)",
        },
        line: {
          DEFAULT: "rgb(var(--qca-line) / <alpha-value>)",
          subtle: "rgb(var(--qca-line-subtle) / <alpha-value>)",
          strong: "rgb(var(--qca-line-strong) / <alpha-value>)",
        },
        quantum: {
          blue: "rgb(var(--qca-blue) / <alpha-value>)",
          cyan: "rgb(var(--qca-cyan) / <alpha-value>)",
          violet: "rgb(var(--qca-violet) / <alpha-value>)",
          amber: "rgb(var(--qca-amber) / <alpha-value>)",
          green: "rgb(var(--qca-green) / <alpha-value>)",
          rose: "rgb(var(--qca-rose) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--qca-ink) / <alpha-value>)",
          secondary: "rgb(var(--qca-ink-secondary) / <alpha-value>)",
          muted: "rgb(var(--qca-ink-muted) / <alpha-value>)",
          faint: "rgb(var(--qca-ink-faint) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      backgroundImage: {
        "quantum-radial":
          "radial-gradient(ellipse at 70% -15%, rgb(var(--qca-blue) / 0.22) 0%, transparent 48%), radial-gradient(ellipse at 10% 35%, rgb(var(--qca-violet) / 0.14) 0%, transparent 42%)",
        "card-gradient": "linear-gradient(145deg, rgb(var(--qca-navy-750)) 0%, rgb(var(--qca-navy-850)) 100%)",
        "feature-gradient": "linear-gradient(135deg, rgb(var(--qca-navy-800)) 0%, rgb(var(--qca-navy-900)) 100%)",
      },
      boxShadow: {
        glow: "0 0 32px rgb(var(--qca-cyan) / 0.24)",
        "glow-blue": "0 0 40px rgb(var(--qca-blue) / 0.28)",
        "glow-prism": "0 0 36px rgb(var(--qca-violet) / 0.25), 0 0 22px rgb(var(--qca-cyan) / 0.18)",
        panel: "0 20px 60px rgba(0, 0, 0, 0.42)",
      },
    },
  },
  plugins: [],
};

export default config;
