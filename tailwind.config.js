/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#12172A',
          900: '#161C33',
          800: '#1F2745',
          700: '#2A3357',
        },
        brass: {
          400: '#D9AF63',
          500: '#C79A44',
          600: '#B98B34',
          700: '#8F6A26',
        },
        paper: {
          DEFAULT: '#F6EFDD',
          line: '#C9BFA0',
          dark: '#EAE0C6',
        },
        ink: '#1B1B1B',
        burgundy: {
          600: '#8B2E2E',
          700: '#6E2222',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 2px 0 rgba(0,0,0,0.05), 0 12px 24px -12px rgba(18,23,42,0.35)',
      },
    },
  },
  plugins: [],
}
