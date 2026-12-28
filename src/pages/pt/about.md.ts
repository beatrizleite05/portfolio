import type { APIRoute } from 'astro';
import { aboutMd } from '../../lib/content';

export const GET: APIRoute = () =>
  new Response(aboutMd('pt'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
