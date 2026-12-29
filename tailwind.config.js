/** @type {import('tailwindcss').Config} */
// Identidade do nihongo-zero: sakura/carmesim é a ÚNICA cor de destaque
// (nada de roxo/índigo como no english-zero). As paletas decorativas
// antigas (indigo, violet, purple, blue, sky, cyan, fuchsia, pink) são
// remapeadas para a escala sakura, então nenhum acento roxo/azul sobra
// nas telas internas. Verde = acerto/conclusão, âmbar = dica/ofensiva.
const sakura = {
  50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 300: '#fda4af',
  400: '#fb7185', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c',
  800: '#9f1239', 900: '#881337', 950: '#4c0519',
};
// Neutros ardósia da paleta aprovada (fundo escuro #0e1117, cartões
// #161b26, texto secundário #9ca3af) no lugar dos neutros quentes.
const neutral = {
  50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1',
  400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151',
  800: '#1f2937', 900: '#111827', 950: '#0e1117',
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
