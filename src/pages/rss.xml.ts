import type { APIRoute } from 'astro';
import { lab, person } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = ({ site }) => {
  const base = site!.origin;
  const items = lab
    .map(
      (l) =>
        `<item><title>${esc(`${l.title}: ${l.note}`)}</title><link>${esc(l.href ?? base)}</link><guid isPermaLink="false">${esc(`${l.date}-${l.title}`)}</guid><pubDate>${new Date(l.date).toUTCString()}</pubDate></item>`,
    )
    .join('');
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(person.name)} — Lab</title><link>${base}</link><description>Dated entries for smaller projects.</description>${items}</channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
