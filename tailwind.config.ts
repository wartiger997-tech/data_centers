import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        "paper-2": "var(--paper-2)",
        sheet: "var(--sheet)",
        card: "var(--card)",
        "card-2": "var(--card-2)",
        line: "var(--line)",
        "line-soft": "var(--line-soft)",
        "line-strong": "var(--line-strong)",
        edge: "var(--edge)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        muted: "var(--muted)",
        "muted-2": "var(--muted-2)",
        green: "var(--green)",
        "green-2": "var(--green-2)",
        "green-3": "var(--green-3)",
        "green-tile": "var(--green-tile)",
        violet: "var(--violet)",
        "violet-tile": "var(--violet-tile)",
        orange: "var(--orange)",
        mint: "var(--mint)",
        rust: "var(--rust)",
        "rust-2": "var(--rust-2)",
      },
      fontFamily: {
        mono: ["var(--font)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 8px)",
      },
      boxShadow: {
        pop: "var(--pop-shadow)",
        card: "var(--card-shadow)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.35s ease both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;