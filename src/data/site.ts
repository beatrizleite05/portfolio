// Fonte única do conteúdo. O HTML, os arquivos .md, o llms.txt e o RSS saem daqui.
// Regra: só fatos verificados. O que falta confirmar fica como [CONFIRM: ...].
// `npm run check:todo` falha enquanto houver [CONFIRM] aqui. Rode antes de publicar.

export type Project = {
  slug: string;
  name: string;
  status: 'live' | 'in progress' | 'archived' | 'private';
  period: string;
  value: string;
  proof: { big: string; label: string };
  problem: string;
  approach: string[];
  result: string;
  limits: string[];
  stack: string;
  links: { label: string; href: string }[];
};

export const person = {
  name: 'Beatriz Leite',
  alsoWritten: 'Maria Beatriz Leite',
  role: 'Applied AI builder',
  github: 'https://github.com/beatrizleite05',
  email: '[CONFIRM: contact email]',
  linkedin: 'https://www.linkedin.com/in/beatriz-leite-80334b244',
};

export const hero = {
  headline: 'I build applied AI, and I show the work.',
  sub: 'Now: a pipeline that turns AI papers into short videos. Before: a local search app for your files.',
  // Números verificados em 2026-12-26 (GitHub). Atualize junto com o conteúdo.
  stats: [
    { value: '123', label: 'commits in WhatTheFile' },
    { value: '56', label: 'eval queries on file' },
  ],
};

export const now =
  'paper-em-video: Phase 0 done (pipeline works end to end with a test voice). Next: first real voice test.';

export const projects: Project[] = [
  {
    slug: 'whatthefile',
    name: 'WhatTheFile',
    status: 'in progress',
    period: 'Apr 2026 to Jun 2026 (last commit 16 Jun 2026)',
    value: 'Find a file by what it means. Everything runs on your computer.',
    proof: { big: '0.714', label: 'Recall@10, 56 queries, 3 May 2026, before the retrieval rework' },
    problem: 'File names do not say what is inside. You remember the content, not the name.',
    approach: [
      'Extract text from PDF, DOCX, XLSX, CSV, TXT, MD and images (OCR, plus a vision model for images).',
      'Index with SQLite full-text search and local embeddings. Rank with reciprocal rank fusion.',
      'Run all models through Ollama. No cloud, no API key.',
    ],
    result:
      'Baseline on file: Recall@10 0.714, MRR 0.662, NDCG@10 0.676, measured on 56 hand-written queries on 3 May 2026, before the retrieval rework. The run after the rework is not published yet.',
    limits: [
      'No public release yet. Targets macOS and Windows. No installer is published.',
      'Semantic results were weak. The rework found the cause: missing task prefixes on the embedding model.',
      'Local embeddings scored 0.596 NDCG@3 against 0.736 for a cloud model. The project accepts this for privacy.',
      'Needs Ollama and several GB of models.',
    ],
    stack: 'Tauri, Rust, React, TypeScript, SQLite (FTS5, sqlite-vec), Ollama',
    links: [
      { label: 'Code', href: 'https://github.com/beatrizleite05/WhatTheFile' },
      {
        label: 'Decision log',
        href: 'https://github.com/beatrizleite05/WhatTheFile/blob/main/docs/technical-decisions.md',
      },
    ],
  },
  {
    slug: 'paper-em-video',
    name: 'paper-em-video',
    status: 'in progress',
    period: 'Dec 2026 to now',
    value: 'A pipeline that turns an AI paper into a short, animated, step-by-step video.',
    proof: { big: '8', label: 'pipeline stages. CI renders an example episode on every push.' },
    problem: 'Developers meet an AI paper for the first time and bounce off the math.',
    approach: [
      'Fixed stages with file contracts and a hash cache. Every file is validated against a schema.',
      'Claude Code writes the creative stages. I review the brief and the script.',
      'Remotion renders from a JSON storyboard that only uses elements from a fixed catalog.',
    ],
    result: 'No result yet. Phase 0 works end to end with a test voice. Real voice and the first real paper come next.',
    limits: [
      'One example episode, written by hand.',
      'Real voice is not tested yet.',
      'Native render on macOS fails inside ~/Documents, so I render in a container.',
      'The repository is private.',
    ],
    stack: 'TypeScript, Remotion, zod, pnpm, Docker, GitHub Actions. ElevenLabs planned for voice.',
    links: [],
  },
];

export const lab: { date: string; title: string; note: string; href?: string; tag: string }[] = [
  {
    date: '2026-12-21',
    title: 'paper-em-video',
    note: 'Phase 0 done. Next: first real voice test.',
    tag: 'private',
  },
  {
    date: '2026-06-16',
    title: 'WhatTheFile',
    note: 'Deleted three dead core modules. One query parser, one source of truth for media types.',
    href: 'https://github.com/beatrizleite05/WhatTheFile',
    tag: 'refactor',
  },
  {
    date: '2026-05-03',
    title: 'WhatTheFile',
    note: 'First eval on file. Recall@10 0.714, MRR 0.662, 56 queries.',
    href: 'https://github.com/beatrizleite05/WhatTheFile',
    tag: 'evals',
  },
  {
    date: '2025-08-11',
    title: 'ai-lead-gen',
    note: 'Agent design for finding leads. Architecture plan and a FastAPI backend skeleton.',
    href: 'https://github.com/beatrizleite05/ai-lead-gen',
    tag: 'agents',
  },
  {
    date: '2025-06-03',
    title: 'influ-trend',
    note: 'Topic trend prediction on creator data. Notebooks. MVP only.',
    href: 'https://github.com/beatrizleite05/influ-trend',
    tag: 'data',
  },
  {
    date: '2025-05-22',
    title: 'TriangleMedia',
    note: 'Marketing agency site, Next.js 15. Live.',
    href: 'https://triangle-media.vercel.app',
    tag: 'web',
  },
];

// Fonte: LinkedIn, colado pela Beatriz em 2026-12-26. O empregador atual fica sem nome (padrão genérico).
export const experience: { when: string; where: string; note: string }[] = [
  {
    when: 'Sep 2026 to now',
    where: 'Tech Analyst, Deloitte',
    note: 'Turning data into decisions by making trusted information reusable across teams. Building AI agents for organisations to hand real work over to.',
  },
  {
    when: 'Oct 2024 to Oct 2026',
    where: 'Technical Lead, JuniFEUP',
    note: 'Led the technical side of web and mobile projects (React, Node, React Native) with GitLab CI/CD pipelines. [CONFIRM: team size and one concrete result]',
  },
  {
    when: 'Jun 2025 to Feb 2026',
    where: 'Earlier roles',
    note: 'Operations intern at Augusta Labs (Jan to Feb 2026). Growth at SpotGov (Oct to Dec 2025). AI data trainee at Upgraide (Jun to Aug 2025).',
  },
  {
    when: '[CONFIRM: years]',
    where: 'Education',
    note: 'FEUP, Informatics and Computing Engineering (LEIC). [CONFIRM: degree status]',
  },
];

export const toolbox: { group: string; items: string }[] = [
  { group: 'Languages', items: 'Rust, TypeScript, Python' },
  { group: 'AI', items: 'Ollama, local embeddings, vision models, Claude Code, LangGraph, Google ADK' },
  { group: 'App and web', items: 'Tauri, React, React Native, Node, Next.js, Tailwind, Framer Motion, Remotion' },
  { group: 'Data', items: 'SQLite (FTS5, sqlite-vec), PostgreSQL, Redis' },
  { group: 'Ship', items: 'Docker, GitHub Actions, GitLab CI/CD, Vercel, Render' },
];

export const about = [
  'I am Beatriz Leite. I build applied AI. I like products where the model does one clear job and the rest is careful engineering.',
  'My recent projects: a local search app that finds files by meaning, and a pipeline that turns AI papers into short videos. I keep decision logs, test sets and the open problems next to the code.',
  'By day I work at Deloitte, in financial services, on reusable data and AI agents.',
];
