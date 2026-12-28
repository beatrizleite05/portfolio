import type { APIRoute } from 'astro';
import { projects } from '../data/site';
import { updated } from '../lib/content';

export const GET: APIRoute = ({ site }) => {
  const base = site!.origin;
  const paths = ['/', '/index.md', '/llms.txt', '/lab.md', '/experience.md', '/about.md', '/contact.md', ...projects.map((p) => `/work/${p.slug}.md`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${base}${p}</loc><lastmod>${updated}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
