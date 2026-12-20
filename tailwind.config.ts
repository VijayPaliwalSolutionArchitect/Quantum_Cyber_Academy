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
          950: "#040914",
          900: "#07111F",
          850: "#0B1628",
          800: "#101E30",
          750: "#142139",
          700: "#1B2C47",
        },
        line: {
          DEFAULT: "#263750",
          subtle: "#1C2B41",
          strong: "#35506B",
        },
        quantum: {
          blue: "#007FFF",
          cyan: "#32D6FF",
          violet: "#8B7CFF",
          amber: "#FFBD59",
          green: "#42D6AA",
          rose: "#FF6B8A",
        },
        ink: {
          DEFAULT: "#F5F8FC",
          secondary: "#C4D1E2",
          muted: "#9CABC0",
          faint: "#6D7E96",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      backgroundImage: {
        "quantum-radial":
          "radial-gradient(ellipse at 70% -15%, rgba(0, 127, 255, 0.22) 0%, transparent 48%), radial-gradient(ellipse at 10% 35%, rgba(139, 124, 255, 0.12) 0%, transparent 42%)",
        "card-gradient": "linear-gradient(145deg, #14213A 0%, #0D1628 100%)",
        "feature-gradient": "linear-gradient(135deg, #102B43 0%, #171B3C 100%)",
      },
      boxShadow: {
        glow: "0 0 32px rgba(50, 214, 255, 0.18)",
        "glow-blue": "0 0 40px rgba(0, 127, 255, 0.25)",
        panel: "0 20px 60px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
