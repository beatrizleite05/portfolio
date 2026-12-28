import type { APIRoute, GetStaticPaths } from 'astro';
import { projects } from '../../data/site';
import { projectMd } from '../../lib/content';

export const getStaticPaths: GetStaticPaths = () => projects.map((p) => ({ params: { slug: p.slug }, props: { p } }));

export const GET: APIRoute = ({ props }) =>
  new Response(projectMd(props.p), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
