/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'accent-purple': '#9B2CFF',
        'accent-purple-dark': '#7B1FE6',
        'accent-purple-light': '#C77DFF',
        'accent-purple-muted': '#B855FF',
        'cyber-cyan': '#38bdf8',
        'cyber-cyan-dark': '#0ea5e9',
        'site-bg': '#080d1a',
        'site-surface': '#0d1526',
        'warm-bg': '#fafaf9',
        'warm-surface': '#f5f5f4',
      },
      fontFamily: {
        'heading': ['var(--font-heading)', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'cyan-glow': '0 0 10px rgba(0, 255, 255, 0.5)',
        'cyan-glow-lg': '0 0 20px rgba(0, 255, 255, 0.6)',
      },
    },
  },
  plugins: [],
}
