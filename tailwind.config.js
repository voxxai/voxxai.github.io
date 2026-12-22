/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0d",
        panel: "#121217",
        text: "#f5f6fb",
        muted: "#a1a8b8",
        red: "#ff1f3d",
        gold: "#e8b84a",
        ember: "#ff5a6e",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
