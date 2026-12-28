// Falha se ainda houver [CONFIRM ...] no conteúdo (inglês e português). Use antes de qualquer deploy público.
import { readFileSync } from 'node:fs';
const files = ['site.ts', 'site.pt.ts'];
const hits = new Set();
for (const f of files) {
  // ignora linhas de comentário (// ...) para não contar a documentação do arquivo
  const src = readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8')
    .split('\n')
    .filter((l) => !l.trim().startsWith('//'))
    .join('\n');
  for (const m of src.matchAll(/\[CONFIRM[^\]]*\]/g)) hits.add(m[0]);
}
if (hits.size) {
  console.error(`${hits.size} item(ns) pendentes em src/data:`);
  for (const h of hits) console.error('  ' + h);
  process.exit(1);
}
console.log('Nenhum [CONFIRM] pendente.');
