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
        'cyber-cyan': '#00ffff',
        'cyber-cyan-dark': '#00e5e5',
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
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
