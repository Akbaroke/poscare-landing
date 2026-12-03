import { LEGAL_EFFECTIVE_DATE } from '$lib/data/legal';
import { SITE } from '$lib/data/site';

export const prerender = true;

const PAGES = [
  { path: '/', priority: '1.0' },
  { path: '/privasi', priority: '0.3', lastmod: LEGAL_EFFECTIVE_DATE },
  { path: '/syarat', priority: '0.3', lastmod: LEGAL_EFFECTIVE_DATE },
];

export const GET = () => {
  const urls = PAGES.map(
    (p) =>
      `  <url><loc>${SITE.url}${p.path === '/' ? '/' : p.path}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}<priority>${p.priority}</priority></url>`,
  ).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
