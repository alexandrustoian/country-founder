import { defineConfig } from 'vite';

// Content-Security-Policy pentru site-ul publicat (GitHub Pages nu poate trimite headere,
// deci o punem în pagină). Scripturile pot veni doar de pe site; cererile, doar spre site
// și spre Worker-ul de clasament (VITE_API_URL).
function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    apply: () => process.env.NODE_ENV !== 'development' && !process.env.NO_CSP, // NO_CSP=1 la build o dezactivează
    transformIndexHtml() {
      let api = '';
      try {
        if (process.env.VITE_API_URL) api = ` ${new URL(process.env.VITE_API_URL).origin}`;
      } catch {
        throw new Error('VITE_API_URL nu este o adresă validă');
      }
      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        `connect-src 'self'${api}`,
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; ');
      return [
        { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: csp }, injectTo: 'head-prepend' },
        { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
      ];
    },
  };
}

export default defineConfig({
  // Pe GitHub Pages site-ul stă într-un subfolder (/country-founder/); vezi .github/workflows/pages.yml
  base: process.env.BASE_PATH || '/',
  plugins: [contentSecurityPolicy()],
  // Harta lumii (world-atlas) e inclusă în pachet, de aici dimensiunea mai mare
  build: { chunkSizeWarningLimit: 1200 },
});
