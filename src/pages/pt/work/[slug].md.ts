import type { APIRoute, GetStaticPaths } from 'astro';
import { getContent } from '../../../data';
import { projectMd } from '../../../lib/content';

export const getStaticPaths: GetStaticPaths = () =>
  getContent('pt').projects.map((p) => ({ params: { slug: p.slug }, props: { p } }));

export const GET: APIRoute = ({ props }) =>
  new Response(projectMd('pt', props.p), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
