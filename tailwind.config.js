/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: {
          DEFAULT: '#0B0E1D',
          800: '#0E1226',
          700: '#141A33',
          600: '#1B2340',
        },
        primary: {
          DEFAULT: '#7C5CFC',
          dark: '#6A48F0',
        },
      },
      boxShadow: {
        'glow-violet': '0 0 40px -10px rgba(124, 92, 252, 0.45)',
      },
    },
  },
  plugins: [],
}