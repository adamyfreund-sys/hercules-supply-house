import { defineConfig } from 'vite';
import { writeFileSync } from 'fs';
import { resolve } from 'path';

// ── Site URL ─────────────────────────────────────────────
// Set VITE_SITE_URL in your .env or in the Vercel dashboard.
// Falls back to the default Vercel project URL.
const SITE_URL = (process.env.VITE_SITE_URL || 'https://freundlab.vercel.app').replace(/\/$/, '');

// ── Sitemap + robots generator ───────────────────────────
// Runs after every build so lastmod and URLs are always fresh.
function generateSeoFiles() {
  return {
    name: 'generate-seo-files',

    closeBundle() {
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      const out   = resolve('dist');

      // ── sitemap.xml ──────────────────────────────────────
      writeFileSync(
        resolve(out, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
                      https://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
        'utf-8',
      );

      // ── robots.txt ───────────────────────────────────────
      writeFileSync(
        resolve(out, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
        'utf-8',
      );

      console.log(`[seo] sitemap.xml + robots.txt → ${SITE_URL}  (lastmod ${today})`);
    },
  };
}

// ── Vite config ──────────────────────────────────────────
export default defineConfig({
  plugins: [generateSeoFiles()],

  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },

  server: {
    port: 3000,
    open: true,
  },
});
