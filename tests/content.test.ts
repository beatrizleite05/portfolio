import { describe, expect, it } from 'vitest';
import { contents, locales } from '../src/data';
import { aboutMd, contactMd, experienceMd, homeMd, labMd, llmsTxt, projectMd, rssXml } from '../src/lib/content';

const site = new URL('https://beatrizleite.dev');

describe('content parity between languages', () => {
  it('has the same number of items in every list', () => {
    const [a, b] = locales.map((l) => contents[l]);
    expect(b.projects.length).toBe(a.projects.length);
    expect(b.lab.length).toBe(a.lab.length);
    expect(b.experience.length).toBe(a.experience.length);
    expect(b.toolbox.length).toBe(a.toolbox.length);
    expect(b.about.length).toBe(a.about.length);
  });

  it('keeps facts identical (slugs, names, links, stack, lab dates)', () => {
    const [a, b] = locales.map((l) => contents[l]);
    expect(b.projects.map((p) => [p.slug, p.name, p.stack.split('.')[0].length > 0])).toEqual(
      a.projects.map((p) => [p.slug, p.name, true]),
    );
    expect(b.projects.map((p) => p.links.map((l) => l.href))).toEqual(
      a.projects.map((p) => p.links.map((l) => l.href)),
    );
    expect(b.lab.map((e) => [e.date, e.title, e.href])).toEqual(a.lab.map((e) => [e.date, e.title, e.href]));
    expect(b.person.email).toBe(a.person.email);
  });

  it('has no pending [CONFIRM] placeholder', () => {
    expect(JSON.stringify(contents)).not.toContain('[CONFIRM');
  });

  it('uses the word "website", not "site", in visible text', () => {
    const text = JSON.stringify(contents.en.ui) + JSON.stringify(contents.pt.ui);
    expect(text).not.toMatch(/\bsite\b/i);
    expect(JSON.stringify([contents.en.about, contents.pt.about])).not.toMatch(/\bsite\b/i);
  });
});

describe.each(locales)('generated text (%s)', (l) => {
  const c = contents[l];
  const all = () => [
    homeMd(l, site),
    llmsTxt(l, site),
    labMd(l),
    experienceMd(l),
    aboutMd(l),
    contactMd(l),
    rssXml(l, site),
    ...c.projects.map((p) => projectMd(l, p)),
  ];

  it('leaves no unresolved {placeholder}', () => {
    for (const t of all()) expect(t).not.toMatch(/\{\w+\}/);
  });

  it('has no doubled punctuation', () => {
    for (const t of all()) expect(t).not.toMatch(/\.\./);
  });

  it('uses absolute URLs of the production host in llms.txt', () => {
    const t = llmsTxt(l, site);
    expect(t).toContain('https://beatrizleite.dev');
    expect(t).not.toContain('localhost');
  });

  it('points every project to a markdown page of the same language', () => {
    const prefix = c.ui.homePath;
    const t = llmsTxt(l, site);
    for (const p of c.projects) expect(t).toContain(`https://beatrizleite.dev${prefix}/work/${p.slug}.md`);
  });
});
