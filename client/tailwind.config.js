/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonBlue: '#00f3ff',
        neonPurple: '#bc13fe',
        darkBg: '#0a0a0a',
        glass: 'rgba(255, 255, 255, 0.05)',
      },
      boxShadow: {
        'neon': '0 0 10px #00f3ff, 0 0 20px #00f3ff',
      },
      fontFamily: {
        mono: ['Fira Code', 'monospace'], // Good for coding portfolios
      }
    },
  },
  plugins: [],
}