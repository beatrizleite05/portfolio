// Testa o resultado do build. Roda depois de `npm run build`.
// Garante que o conteúdo está no HTML (sem JavaScript) e que os arquivos para agents existem.
import { existsSync, readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../dist/${f}`, import.meta.url), 'utf8');
const errors = [];
const must = (cond, msg) => {
  if (!cond) errors.push(msg);
};

for (const f of [
  'index.html',
  'pt/index.html',
  'llms.txt',
  'pt/llms.txt',
  'index.md',
  'pt/index.md',
  'sitemap.xml',
  'rss.xml',
  '404.html',
  '_headers',
]) {
  must(existsSync(new URL(`../dist/${f}`, import.meta.url)), `missing dist/${f}`);
}

if (!errors.length) {
  const en = read('index.html');
  const pt = read('pt/index.html');
  must(en.includes('<html lang="en"'), 'index.html: lang is not en');
  must(pt.includes('<html lang="pt-BR"'), 'pt/index.html: lang is not pt-BR');
  must(en.includes('Recall@10') && en.includes('Phase 0'), 'index.html: project facts are not in the HTML');
  must(pt.includes('Recall@10') && pt.includes('Phase 0'), 'pt/index.html: project facts are not in the HTML');
  must(en.includes('rel="canonical"') && pt.includes('rel="canonical"'), 'missing canonical link');
  must(en.includes('hreflang="pt-BR"') && pt.includes('hreflang="en"'), 'missing hreflang links');
  for (const f of ['index.html', 'pt/index.html', 'llms.txt', 'pt/llms.txt', 'sitemap.xml', 'rss.xml']) {
    must(!read(f).includes('localhost'), `dist/${f} mentions localhost. Set SITE_URL for the build.`);
  }
  must(!/\[CONFIRM/.test(en + pt), 'a [CONFIRM] placeholder reached the HTML');
}

if (errors.length) {
  console.error(errors.map((e) => `- ${e}`).join('\n'));
  process.exit(1);
}
console.log('dist looks right.');
