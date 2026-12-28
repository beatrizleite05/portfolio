import { contents, type Content, type Locale } from '../data';
import { fmt } from '../data/site';
import activity from '../data/activity.json';

export const updated = new Date().toISOString().slice(0, 10);
export const activityTotal: number = activity.total;

export const SECTION_IDS = ['work', 'lab', 'experience', 'toolbox', 'about', 'contact'] as const;

/** Seções com título e resumo já no idioma certo. */
export function sectionsOf(c: Content) {
  const n: Record<string, number> = { work: c.projects.length, lab: c.lab.length };
  return SECTION_IDS.map((id) => ({
    id,
    title: c.ui.sections[id].title,
    sum: fmt(c.ui.sections[id].sum, { n: n[id] ?? 0 }),
  }));
}

/** Troca [CONFIRM: x] por um destaque visível. Só para uso em set:html com texto do próprio website. */
export function withTodo(s: string): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\[CONFIRM[^\]]*\]/g, (m) => `<mark class="todo">${m}</mark>`);
}

export function host(site: URL | undefined): string {
  return site ? site.host : 'localhost:4321';
}

/** Prefixo de rota do idioma: '' para en, '/pt' para pt. */
export const prefix = (l: Locale) => contents[l].ui.homePath;

export function curlLine(site: URL | undefined, l: Locale): string {
  return `curl ${host(site)}${prefix(l)}/llms.txt`;
}

export function projectMd(l: Locale, p: Content['projects'][number]): string {
  const { ui } = contents[l];
  const m = ui.md;
  return [
    `# ${p.name}`,
    '',
    fmt(m.statusPeriod, { status: ui.status[p.status], period: p.period }),
    '',
    p.value,
    '',
    fmt(m.proof, { big: p.proof.big, label: p.proof.label.replace(/\.$/, '') }),
    '',
    `## ${m.problem}`,
    p.problem,
    '',
    `## ${m.approach}`,
    ...p.approach.map((a) => `- ${a}`),
    '',
    `## ${m.result}`,
    p.result,
    '',
    `## ${m.limits}`,
    ...p.limits.map((x) => `- ${x}`),
    '',
    fmt(m.stackLine, { stack: p.stack }),
    '',
    p.links.length ? p.links.map((k) => `- [${k.label}](${k.href})`).join('\n') : m.noLinks,
    '',
  ].join('\n');
}

export function labMd(l: Locale): string {
  const c = contents[l];
  return [
    '# ' + c.ui.md.lab,
    '',
    c.ui.md.labIntro,
    '',
    ...c.lab.map((e) => `- ${e.date} · ${e.title}: ${e.note}${e.href ? ` (${e.href})` : ''}`),
    '',
  ].join('\n');
}
export function experienceMd(l: Locale): string {
  const c = contents[l];
  return ['# ' + c.ui.md.experience, '', ...c.experience.map((e) => `- ${e.when} · ${e.where}: ${e.note}`), ''].join(
    '\n',
  );
}
export function aboutMd(l: Locale): string {
  const c = contents[l];
  return [
    '# ' + c.ui.md.about,
    '',
    ...c.about.flatMap((p) => [p, '']),
    fmt(c.ui.md.alsoWritten, { name: c.person.alsoWritten }),
    '',
  ].join('\n');
}
export function contactMd(l: Locale): string {
  const { person, ui } = contents[l];
  return [
    '# ' + ui.md.contact,
    '',
    `- ${ui.md.email}: ${person.email}`,
    `- ${ui.md.github}: ${person.github}`,
    `- ${ui.md.linkedin}: ${person.linkedin}`,
    '',
  ].join('\n');
}

/** Página inicial inteira em markdown. Serve ao /index.md e ao modo "view as agent". */
export function homeMd(l: Locale, site: URL | undefined): string {
  const c = contents[l];
  const m = c.ui.md;
  const base = (site ? site.origin : '') + prefix(l);
  return [
    `# ${c.person.name}`,
    '',
    `${c.person.role}. ${m.updated}: ${updated}.`,
    '',
    `> ${c.hero.headline} ${c.hero.sub}`,
    '',
    `## ${m.now}`,
    `- ${c.now}`,
    '',
    `## ${m.facts}`,
    ...c.hero.stats.map((s) => `- ${s.value} ${s.label}`),
    `- ${fmt(m.activityFact, { n: activityTotal, date: activity.generated })}`,
    '',
    `## ${m.work}`,
    ...c.projects.flatMap((p) => [
      `### ${p.name} (${c.ui.status[p.status]})`,
      `- ${p.value}`,
      `- ${fmt(m.proof, { big: p.proof.big, label: p.proof.label.replace(/\.$/, '') })}`,
      `- ${fmt(m.limitsLine, { text: p.limits.join(' ') })}`,
      `- ${fmt(m.detail, { url: `${base}/work/${p.slug}.md` })}`,
      ...p.links.map((k) => `- ${k.label}: ${k.href}`),
      '',
    ]),
    `## ${m.lab}`,
    ...c.lab.map((e) => `- ${e.date} · ${e.title}: ${e.note}`),
    '',
    `## ${m.toolbox}`,
    ...c.toolbox.map((t) => `- ${t.group}: ${t.items}`),
    '',
    `## ${m.about}`,
    ...c.about,
    '',
    `## ${m.contact}`,
    `- ${m.email}: ${c.person.email}`,
    `- ${m.github}: ${c.person.github}`,
    `- ${m.linkedin}: ${c.person.linkedin}`,
    '',
  ].join('\n');
}

export function llmsTxt(l: Locale, site: URL | undefined): string {
  const c = contents[l];
  const m = c.ui.md;
  const origin = site ? site.origin : '';
  const base = origin + prefix(l);
  const other = contents[l === 'en' ? 'pt' : 'en'];
  return [
    `# ${c.person.name}`,
    '',
    `> ${fmt(m.llmsSummary, { role: c.person.role })}`,
    '',
    fmt(m.llmsMeta, { date: updated }),
    fmt(m.alsoWritten, { name: c.person.alsoWritten }),
    m.employer,
    `${l === 'en' ? 'Languages' : 'Idiomas'}: [${other.ui.htmlLang}](${origin}${other.ui.homePath}/llms.txt)`,
    '',
    `## ${m.work}`,
    ...c.projects.map(
      (p) => `- [${p.name}](${base}/work/${p.slug}.md): ${p.value} ${m.statusLabel}: ${c.ui.status[p.status]}.`,
    ),
    '',
    `## ${m.lab}`,
    `- [Lab log](${base}/lab.md): ${m.labLogLink.split(': ')[1]}`,
    '',
    `## ${m.about}`,
    `- [${m.about}](${base}/about.md): ${m.aboutLink.split(': ')[1]}`,
    `- [${m.experience}](${base}/experience.md): ${m.experienceLink.split(': ')[1]}`,
    `- [${m.contact}](${base}/contact.md): ${m.contactLink.split(': ')[1]}`,
    `- [${m.fullPage}](${base}/index.md)`,
    '',
    `## ${m.source}`,
    `- [GitHub](${c.person.github}): ${m.sourceLink}`,
    '',
    `## ${m.optional}`,
    `- [RSS](${base}/rss.xml): ${m.rssLink.split(': ')[1]}`,
    '',
  ].join('\n');
}

export function rssXml(l: Locale, site: URL): string {
  const c = contents[l];
  const origin = site.origin;
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const items = c.lab
    .map(
      (e) =>
        `<item><title>${esc(`${e.title}: ${e.note}`)}</title><link>${esc(e.href ?? origin)}</link><guid isPermaLink="false">${esc(`${e.date}-${e.title}`)}</guid><pubDate>${new Date(e.date).toUTCString()}</pubDate></item>`,
    )
    .join('');
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(fmt(c.ui.md.rssTitle, { name: c.person.name }))}</title><link>${origin}${prefix(l)}/</link><description>${esc(c.ui.md.rssDesc)}</description><language>${c.ui.htmlLang}</language>${items}</channel></rss>`;
}
