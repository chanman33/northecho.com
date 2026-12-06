import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--ne-paper)",
        ink: "var(--ne-ink)",
        harbor: {
          DEFAULT: "var(--ne-harbor)",
          deep: "var(--ne-harbor-deep)",
        },
        sky: "var(--ne-sky)",
        stone: "var(--ne-stone)",
        slate: "var(--ne-slate)",
        rule: "var(--ne-rule)",
        up: "var(--ne-up)",
        down: "var(--ne-down)",
      },
      borderRadius: {
        DEFAULT: "var(--ne-radius)",
      },
      boxShadow: {
        float: "0 1px 2px rgba(20, 22, 26, 0.06)",
      },
      fontFamily: {
        serif: "var(--ne-font-serif)",
        sans: "var(--ne-font-sans)",
      },
      fontSize: {
        label: ["13px", { lineHeight: "1.4", letterSpacing: "0.08em" }],
        caption: ["14px", { lineHeight: "1.5" }],
      },
      maxWidth: {
        container: "var(--ne-container)",
        prose: "var(--ne-prose)",
      },
    },
  },
  plugins: [],
};

export default config;
