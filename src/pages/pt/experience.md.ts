import type { APIRoute } from 'astro';
import { experienceMd } from '../../lib/content';

export const GET: APIRoute = () =>
  new Response(experienceMd('pt'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
