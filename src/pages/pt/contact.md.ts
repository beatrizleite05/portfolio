import type { APIRoute } from 'astro';
import { contactMd } from '../../lib/content';

export const GET: APIRoute = () =>
  new Response(contactMd('pt'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
