import { about, experience, hero, lab, now, person, projects, toolbox } from '../data/site';
import activity from '../data/activity.json';

export const SECTIONS = [
  { id: 'work', title: 'Work', sum: `${projects.length} projects, both in progress. Limits shown.` },
  { id: 'lab', title: 'Lab', sum: `${lab.length} smaller entries, newest first` },
  { id: 'experience', title: 'Experience', sum: 'Financial services. Education.' },
  { id: 'toolbox', title: 'Toolbox', sum: 'Languages, AI, app and web, data, ship' },
  { id: 'about', title: 'About', sum: 'Applied AI builder' },
  { id: 'contact', title: 'Contact', sum: 'Write to me' },
] as const;

export const updated = new Date().toISOString().slice(0, 10);
export const activityTotal: number = activity.total;

/** Troca [CONFIRM: x] por um destaque visível. Só para uso em set:html com texto do próprio site. */
export function withTodo(s: string): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\[CONFIRM[^\]]*\]/g, (m) => `<mark class="todo">${m}</mark>`);
}

export function host(site: URL | undefined): string {
  return site ? site.host : 'localhost:4321';
}

export function curlLine(site: URL | undefined): string {
  return `curl ${host(site)}/llms.txt`;
}

export function projectMd(p: (typeof projects)[number]): string {
  return [
    `# ${p.name}`,
    '',
    `Status: ${p.status}. Period: ${p.period}.`,
    '',
    p.value,
    '',
    `Proof: ${p.proof.big}, ${p.proof.label}.`,
    '',
    '## Problem',
    p.problem,
    '',
    '## Approach',
    ...p.approach.map((a) => `- ${a}`),
    '',
    '## Result',
    p.result,
    '',
    '## Limits',
    ...p.limits.map((l) => `- ${l}`),
    '',
    `Stack: ${p.stack}`,
    '',
    p.links.length ? p.links.map((l) => `- [${l.label}](${l.href})`).join('\n') : 'Links: none (private repository).',
    '',
  ].join('\n');
}

export function labMd(): string {
  return ['# Lab', '', 'Smaller things. Dated. Some unfinished.', '', ...lab.map((l) => `- ${l.date} · ${l.title}: ${l.note}${l.href ? ` (${l.href})` : ''}`), ''].join('\n');
}
export function experienceMd(): string {
  return ['# Experience', '', ...experience.map((e) => `- ${e.when} · ${e.where}: ${e.note}`), ''].join('\n');
}
export function aboutMd(): string {
  return ['# About', '', ...about.flatMap((p) => [p, '']), `Also written as: ${person.alsoWritten}.`, ''].join('\n');
}
export function contactMd(): string {
  return ['# Contact', '', `- Email: ${person.email}`, `- GitHub: ${person.github}`, `- LinkedIn: ${person.linkedin}`, ''].join('\n');
}

/** Página inicial inteira em markdown. Serve ao /index.md e ao modo "ver como agente". */
export function homeMd(site: URL | undefined): string {
  const base = site ? site.origin : '';
  return [
    `# ${person.name}`,
    '',
    `${person.role}. Updated: ${updated}.`,
    '',
    `> ${hero.headline} ${hero.sub}`,
    '',
    '## Now',
    `- ${now}`,
    '',
    '## Facts',
    ...hero.stats.map((s) => `- ${s.value} ${s.label}`),
    `- ${activityTotal} public GitHub contributions in the last 12 months (generated ${activity.generated})`,
    '',
    '## Work',
    ...projects.flatMap((p) => [
      `### ${p.name} (${p.status})`,
      `- ${p.value}`,
      `- Proof: ${p.proof.big}, ${p.proof.label}.`,
      `- Limits: ${p.limits.join(' ')}`,
      `- Detail: ${base}/work/${p.slug}.md`,
      ...p.links.map((l) => `- ${l.label}: ${l.href}`),
      '',
    ]),
    '## Lab',
    ...lab.map((l) => `- ${l.date} · ${l.title}: ${l.note}`),
    '',
    '## Toolbox',
    ...toolbox.map((t) => `- ${t.group}: ${t.items}`),
    '',
    '## About',
    ...about,
    '',
    '## Contact',
    `- Email: ${person.email}`,
    `- GitHub: ${person.github}`,
    '',
  ].join('\n');
}

export function llmsTxt(site: URL | undefined): string {
  const base = site ? site.origin : '';
  return [
    `# ${person.name}`,
    '',
    `> ${person.role}. Builds local-first AI software and AI content pipelines. This site lists projects with dates, numbers and known limits.`,
    '',
    `Last updated: ${updated}. Dates use ISO 8601. Status labels: live, in progress, archived, private.`,
    `Also written as: ${person.alsoWritten}.`,
    'The owner works at Deloitte, in financial services.',
    '',
    '## Work',
    ...projects.map((p) => `- [${p.name}](${base}/work/${p.slug}.md): ${p.value} Status: ${p.status}.`),
    '',
    '## Lab',
    `- [Lab log](${base}/lab.md): Dated entries for smaller projects.`,
    '',
    '## About',
    `- [About](${base}/about.md): Short bio.`,
    `- [Experience](${base}/experience.md): Roles and education.`,
    `- [Contact](${base}/contact.md): Email and links.`,
    `- [Full page as markdown](${base}/index.md)`,
    '',
    '## Source',
    `- [GitHub](${person.github}): All public code.`,
    '',
    '## Optional',
    `- [RSS](${base}/rss.xml): Lab log feed.`,
    '',
  ].join('\n');
}
