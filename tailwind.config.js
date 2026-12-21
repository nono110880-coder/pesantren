/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        crafto: {
          deep: '#11153a',
          navy: '#141946',
          royal: '#1b2160',
          indigo: '#3b4cca',
          cobalt: '#2e3a8c',
          yellow: '#ffea23',
          gold: '#ffe01b',
          surface: '#f5f7fc',
          border: '#e4e8f4',
          muted: '#646b82',
        }
      },
      boxShadow: {
        crafto: '0 12px 35px rgba(20, 25, 70, 0.06)',
        'crafto-lg': '0 22px 50px rgba(20, 25, 70, 0.12)',
      }
    },
  },
  plugins: [],
}
