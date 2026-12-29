/** @type {import('tailwindcss').Config} */
// Identidade do nihongo-zero: sakura/carmesim é a ÚNICA cor de destaque
// (nada de roxo/índigo como no english-zero). As paletas decorativas
// antigas (indigo, violet, purple, blue, sky, cyan, fuchsia, pink) são
// remapeadas para a escala sakura, então nenhum acento roxo/azul sobra
// nas telas internas. Verde = acerto/conclusão, âmbar = dica/ofensiva.
const sakura = {
  50: '#fff1f3', 100: '#ffe0e5', 200: '#ffc6d0', 300: '#ff9eae',
  400: '#ff6681', 500: '#f8375d', 600: '#e51746', 700: '#c10e39',
  800: '#a10f36', 900: '#891134', 950: '#4c0519',
};
// Neutros quentes (carvão com leve tom rosado) no lugar do slate azulado.
const neutral = {
  50: '#faf7f8', 100: '#f3eef0', 200: '#e7dde1', 300: '#d3c4cb',
  400: '#b3a0a9', 500: '#8f7a84', 600: '#6f5c66', 700: '#54454e',
  800: '#3a3038', 900: '#241d24', 950: '#100d10',
};
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
        jp: ['"Noto Sans JP"', 'sans-serif'],
      },
      colors: {
        sakura,
        slate: neutral,
        indigo: sakura, violet: sakura, purple: sakura, fuchsia: sakura,
        pink: sakura, blue: sakura, sky: sakura, cyan: sakura, teal: sakura,
      },
    },
  },
  plugins: [],
};
