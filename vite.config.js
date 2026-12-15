import { createHash } from 'node:crypto';
import { defineConfig } from 'vite';

// Content-Security-Policy pentru site-ul publicat (GitHub Pages nu poate trimite headere,
// deci o punem în pagină). Scripturile pot veni doar de pe site și de la Cloudflare Web
// Analytics; cererile, doar spre site, spre Web Analytics și spre Worker-ul de clasament (VITE_API_URL).
// Hash-urile scripturilor inline (completate de single-file, folosite în CSP)
const inlineScriptHashes = [];

function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    apply: () => process.env.NODE_ENV !== 'development' && !process.env.NO_CSP, // NO_CSP=1 la build o dezactivează
    // Rulează după single-file, ca să știe hash-urile scripturilor puse în pagină
    transformIndexHtml: { order: 'post', handler() {
      let api = '';
      try {
        if (process.env.VITE_API_URL) api = ` ${new URL(process.env.VITE_API_URL).origin}`;
      } catch {
        throw new Error('VITE_API_URL nu este o adresă validă');
      }
      const csp = [
        "default-src 'self'",
        `script-src 'self' https://static.cloudflareinsights.com${inlineScriptHashes.map((h) => ` ${h}`).join('')}`,
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        `connect-src 'self' https://cloudflareinsights.com${api}`,
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; ');
      return [
        { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: csp }, injectTo: 'head-prepend' },
        { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
      ];
    } },
  };
}

// Pune CSS-ul și JS-ul direct în index.html, ca site-ul publicat să fie un singur fișier.
// Fișierele separate din assets/ ajungeau uneori la telefoane descărcate ca fișier sau deloc
// (pagină albă în Safari, pagină fără stiluri în Chrome). Cu totul în pagină, dacă se
// încarcă pagina, se încarcă și jocul. Scriptul inline e permis în CSP prin hash-ul lui.
function singleFile() {
  return {
    name: 'single-file',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle;
        if (!bundle) return html;
        inlineScriptHashes.length = 0;
        for (const [fileName, item] of Object.entries(bundle)) {
          const esc = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          if (item.type === 'chunk' && item.isEntry) {
            const code = item.code.replace(/<\/script/gi, '<\\/script');
            const re = new RegExp(`<script[^>]*src="[^"]*${esc}"[^>]*></script>`);
            if (!re.test(html)) throw new Error(`single-file: nu găsesc scriptul ${fileName} în index.html`);
            html = html.replace(re, () => `<script type="module">${code}</script>`);
            inlineScriptHashes.push(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
            delete bundle[fileName];
          } else if (item.type === 'asset' && fileName.endsWith('.css')) {
            const css = String(item.source).replace(/<\/style/gi, '<\\/style');
            const re = new RegExp(`<link[^>]*href="[^"]*${esc}"[^>]*>`);
            if (!re.test(html)) throw new Error(`single-file: nu găsesc stilul ${fileName} în index.html`);
            html = html.replace(re, () => `<style>${css}</style>`);
            delete bundle[fileName];
          }
        }
        const left = Object.keys(bundle).filter((f) => f !== 'index.html' && /\.(js|css)$/.test(f));
        if (left.length) throw new Error(`single-file: au rămas fișiere separate: ${left.join(', ')}`);
        return html;
      },
    },
  };
}

export default defineConfig({
  // Pe GitHub Pages jocul stă direct pe domeniu (pauzadejoc.ro); vezi .github/workflows/pages.yml
  base: process.env.BASE_PATH || '/',
  plugins: [singleFile(), contentSecurityPolicy()],
  // Harta lumii (world-atlas) e inclusă în pachet, de aici dimensiunea mai mare
  build: { chunkSizeWarningLimit: 1200 },
});
