import type { APIRoute } from 'astro';
import { llmsTxt } from '../lib/content';

export const GET: APIRoute = ({ site }) =>
  new Response(llmsTxt('en', site), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
