/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: {
          50: '#0ff6ff',
          100: '#00e5ff',
        },
        panel: 'rgba(255,255,255,0.04)',
      },
      boxShadow: {
        neon: '0 6px 30px rgba(123, 55, 255, 0.08), inset 0 1px 0 rgba(255,255,255,0.02)'
      }
    }
  },
  plugins: [],
}
