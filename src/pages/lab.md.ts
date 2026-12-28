import type { APIRoute } from 'astro';
import { labMd } from '../lib/content';

export const GET: APIRoute = () =>
  new Response(labMd('en'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
