import { defineConfig } from 'vite';

export default defineConfig({
  // Harta lumii (world-atlas) e inclusă în pachet, de aici dimensiunea mai mare
  build: { chunkSizeWarningLimit: 1200 },
});
