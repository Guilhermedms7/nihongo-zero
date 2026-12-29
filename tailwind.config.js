/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
        jp: ['"Noto Sans JP"', 'sans-serif'],
      },
      colors: {
        sakura: {
          50: '#fff1f3',
          100: '#ffe0e5',
          200: '#ffc6d0',
          300: '#ff9eae',
          400: '#ff6681',
          500: '#f8375d',
          600: '#e51746',
          700: '#c10e39',
          800: '#a10f36',
          900: '#891134',
          950: '#4c0519',
        },
      },
    },
  },
  plugins: [],
};
