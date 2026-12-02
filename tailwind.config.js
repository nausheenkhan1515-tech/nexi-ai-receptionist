/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        nexi: {
          bg: "#10102B",
          surface: "#181836",
          card: "#1D1D3F",
          border: "#2C2C55",
          violet: "#8B5CF6",
          mint: "#10B981",
          pink: "#EC4899",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(139, 92, 246, 0.35)",
      },
    },
  },
  plugins: [],
};