// Atualiza src/data/activity.json com a contagem diária de contribuições dos últimos 12 meses.
// Local: usa o `gh` autenticado. No CI: defina GITHUB_TOKEN (classic, read:user) e o script usa a API direto.
// Só grava data e contagem. Nada mais.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const query = `query{viewer{contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;

async function run() {
  if (process.env.GITHUB_TOKEN) {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return res.json();
  }
  return JSON.parse(execFileSync('gh', ['api', 'graphql', '-f', `query=${query}`], { encoding: 'utf8' }));
}

const json = await run();
const cal = json.data.viewer.contributionsCollection.contributionCalendar;
const days = cal.weeks
  .flatMap((w) => w.contributionDays)
  .map((d) => [d.date, d.contributionCount])
  .slice(-364);
const out = { generated: new Date().toISOString().slice(0, 10), total: days.reduce((s, d) => s + d[1], 0), days };
writeFileSync(new URL('../src/data/activity.json', import.meta.url), JSON.stringify(out));
console.log(`activity.json: ${days.length} days, ${out.total} contributions`);
