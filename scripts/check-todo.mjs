// Falha se ainda houver [CONFIRM ...] no conteúdo. Use antes de qualquer deploy público.
import { readFileSync } from 'node:fs';
// ignora linhas de comentário (// ...) para não contar a documentação do arquivo
const src = readFileSync(new URL('../src/data/site.ts', import.meta.url), 'utf8')
  .split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
const hits = [...src.matchAll(/\[CONFIRM[^\]]*\]/g)].map((m) => m[0]);
if (hits.length) {
  console.error(`${hits.length} item(ns) pendentes em src/data/site.ts:`);
  for (const h of hits) console.error('  ' + h);
  process.exit(1);
}
console.log('Nenhum [CONFIRM] pendente.');
