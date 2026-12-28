import type { APIRoute } from 'astro';
import { homeMd } from '../../lib/content';

export const GET: APIRoute = ({ site }) =>
  new Response(homeMd('pt', site), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
