import type { APIRoute } from 'astro';
import { contents, locales } from '../data';
import { prefix, updated } from '../lib/content';

export const GET: APIRoute = ({ site }) => {
  const base = site!.origin;
  const paths = locales.flatMap((l) => {
    const p = prefix(l);
    return [
      `${p}/`,
      `${p}/index.md`,
      `${p}/llms.txt`,
      `${p}/lab.md`,
      `${p}/experience.md`,
      `${p}/about.md`,
      `${p}/contact.md`,
      ...contents[l].projects.map((x) => `${p}/work/${x.slug}.md`),
    ];
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${base}${p}</loc><lastmod>${updated}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
