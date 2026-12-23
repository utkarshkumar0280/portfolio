// Runs after `ng build`: the last touches a static host needs.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const out = 'dist/portfolio/browser';

// Cloudflare Pages serves /404.html, with a 404 status, for unknown addresses.
writeFileSync(`${out}/404.html`, readFileSync(`${out}/404/index.html`));
rmSync(`${out}/404`, { recursive: true });
rmSync(`${out}/index.csr.html`, { force: true });

// A sitemap needs the live address, so it waits until SITE_URL is set.
const site = /SITE_URL = '([^']*)'/.exec(readFileSync('src/content/site.ts', 'utf8'))?.[1];
const routes = Object.keys(
  JSON.parse(readFileSync('dist/portfolio/prerendered-routes.json', 'utf8')).routes,
).filter((route) => route !== '/404');
if (site) {
  const urls = routes.map((route) => `  <url><loc>${site}${route}</loc></url>`).join('\n');
  writeFileSync(
    `${out}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
}

const missing = routes.filter(
  (route) => !existsSync(`${out}${route === '/' ? '' : route}/index.html`),
);
if (missing.length) throw new Error(`No HTML was written for ${missing.join(', ')}`);
console.log(`Ready to publish: ${out} (${routes.length} pages and a 404 page).`);
