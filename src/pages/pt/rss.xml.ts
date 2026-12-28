import type { APIRoute } from 'astro';
import { rssXml } from '../../lib/content';

export const GET: APIRoute = ({ site }) =>
  new Response(rssXml('pt', site!), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
