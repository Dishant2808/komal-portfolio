/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary creative colors - fresh teal/emerald theme
        Teal: "#14b8a6",           // Vibrant teal
        Emerald: "#10b981",         // Emerald green
        Cyan: "#06b6d4",           // Cyan blue
        Mint: "#34d399",           // Mint green
        Aqua: "#22d3ee",           // Aqua cyan
        Jade: "#059669",           // Jade green
        Turquoise: "#2dd4bf",      // Turquoise
        Ocean: "#0891b2",          // Ocean blue
        Black: "#000000",
        // Light theme remap
        DeepNightBlack: "#ffffff", // main surface
        MidNightBlack: "#f0fdfa",  // subtle section bg (teal tint)
        EveningBlack: "#f0fdf9",   // card bg (teal tint)
        DarkGray: "#d1fae5",       // borders/dividers (mint tint)
        SlateGray: "#a7f3d0",      // muted borders
        LightGray: "#64748b",      // secondary text (cool gray)
        SilverGray: "#334155",     // primary dark text on white
        Snow: "#1e293b",           // titles (cool dark)
      },
      fontFamily: {
        'cascadia-normal': ['cascadia-normal'],
        'circular': ['circular-normal', 'sans-serif'],
        'circular-light': ['circular-light', 'sans-serif'],
        'circular-normal': ['circular-normal', 'sans-serif'],
        'circular-medium': ['circular-medium', 'sans-serif'],
        'circular-bold': ['circular-bold', 'sans-serif'],

      }
    },
  },
}