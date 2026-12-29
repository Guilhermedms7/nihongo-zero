import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Chunks separados para cache: o código do app muda com frequência,
        // os dados do curso e as bibliotecas quase nunca. Isso não reduz o
        // total baixado na primeira visita (a trilha precisa dos dados),
        // mas evita rebaixar ~3 MB a cada deploy de código.
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          // audioManifest fica fora: ele já é lazy (só entra com o TTS).
          if (id.includes('/src/data/') && !id.includes('audioManifest'))
            return 'course-data';
          return undefined;
        },
      },
    },
  },
});
