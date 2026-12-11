import { defineConfig } from 'vite';

export default defineConfig({
  // Pe GitHub Pages site-ul stă într-un subfolder (/country-founder/); vezi .github/workflows/pages.yml
  base: process.env.BASE_PATH || '/',
  // Harta lumii (world-atlas) e inclusă în pachet, de aici dimensiunea mai mare
  build: { chunkSizeWarningLimit: 1200 },
});
