// Fonte única do conteúdo em inglês (idioma original). A versão em português fica em site.pt.ts.
// O HTML, os arquivos .md, o llms.txt e o RSS saem daqui.
// Regra: só fatos verificados. O que falta confirmar fica como [CONFIRM: ...].
// `npm run check:todo` falha enquanto houver [CONFIRM] aqui ou em site.pt.ts. Rode antes de publicar.

export type Locale = 'en' | 'pt';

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

export type LabEntry = { date: string; title: string; note: string; href?: string; tag: string };
export type Job = { when: string; where: string; note: string };

/** Textos da interface e das páginas markdown. `{x}` é substituído por `fmt()`. */
export type UI = {
  htmlLang: string;
  homePath: string;
  switchTo: { label: string; short: string; href: string; lang: string };
  navLabel: string;
  skip: string;
  agentsLabel: string;
  copy: string;
  copied: string;
  copyFail: string;
  copyAria: string;
  toolsHint: string;
  expandAll: string;
  collapseAll: string;
  sections: Record<'work' | 'lab' | 'experience' | 'toolbox' | 'about' | 'contact', { title: string; sum: string }>;
  problem: string;
  approach: string;
  result: string;
  limits: string;
  stack: string;
  status: Record<Project['status'], string>;
  privateRepo: string;
  asMarkdown: string;
  footerMarkdown: string;
  footerBuilt: string;
  activityAria: string;
  activityText: string;
  contactEmail: string;
  openGithub: string;
  openRepo: string;
  notFound: { title: string; h1: string; before: string; link: string; after: string };
  palette: {
    aria: string;
    placeholder: string;
    command: string;
    goTo: string;
    section: string;
    open: string;
    viewAgent: string;
    copyCmd: string;
    openRss: string;
    empty: string;
    hint: string;
  };
  agent: { aria: string; intro: string; copy: string; copied: string; human: string };
  md: {
    updated: string;
    now: string;
    facts: string;
    work: string;
    lab: string;
    toolbox: string;
    about: string;
    contact: string;
    experience: string;
    problem: string;
    approach: string;
    result: string;
    limits: string;
    statusPeriod: string;
    proof: string;
    stackLine: string;
    noLinks: string;
    detail: string;
    limitsLine: string;
    activityFact: string;
    labIntro: string;
    email: string;
    github: string;
    linkedin: string;
    alsoWritten: string;
    llmsSummary: string;
    llmsMeta: string;
    employer: string;
    labLogLink: string;
    aboutLink: string;
    experienceLink: string;
    contactLink: string;
    fullPage: string;
    source: string;
    sourceLink: string;
    optional: string;
    rssLink: string;
    rssTitle: string;
    rssDesc: string;
    statusLabel: string;
  };
};

export type Content = {
  person: { name: string; alsoWritten: string; role: string; github: string; email: string; linkedin: string };
  hero: { headline: string; sub: string; stats: { value: string; label: string }[] };
  now: string;
  projects: Project[];
  lab: LabEntry[];
  experience: Job[];
  toolbox: { group: string; items: string }[];
  about: string[];
  ui: UI;
};

/** Substitui `{chave}` por valores. */
export function fmt(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

export const en: Content = {
  person: {
    name: 'Beatriz Leite',
    alsoWritten: 'Maria Beatriz Leite',
    role: 'Applied AI builder',
    github: 'https://github.com/beatrizleite05',
    email: 'hello@beatrizleite.dev',
    linkedin: 'https://www.linkedin.com/in/beatriz-leite-80334b244',
  },

  hero: {
    headline: 'I build with AI and write down what works and what does not.',
    sub: 'Right now I am building a pipeline that turns AI papers into short videos. Before that, a search app that finds your files by what is inside them.',
    // Números verificados em 2026-12-26 (GitHub). Atualize junto com o conteúdo.
    stats: [
      { value: '123', label: 'commits in WhatTheFile' },
      { value: '56', label: 'eval queries on file' },
    ],
  },

  now: 'paper-em-video: Phase 0 done (pipeline works end to end with a test voice). Next: first real voice test.',

  projects: [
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
      result:
        'No result yet. Phase 0 works end to end with a test voice. Real voice and the first real paper come next.',
      limits: [
        'One example episode, written by hand.',
        'Real voice is not tested yet.',
        'Native render on macOS fails inside ~/Documents, so I render in a container.',
        'The repository is private.',
      ],
      stack: 'TypeScript, Remotion, zod, pnpm, Docker, GitHub Actions. ElevenLabs planned for voice.',
      links: [],
    },
  ],

  lab: [
    { date: '2026-12-21', title: 'paper-em-video', note: 'Phase 0 done. Next: first real voice test.', tag: 'private' },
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
      note: 'Marketing agency website, Next.js 15. Live.',
      href: 'https://triangle-media.vercel.app',
      tag: 'web',
    },
  ],

  // Fonte: LinkedIn, colado pela Beatriz em 2026-12-26.
  experience: [
    {
      when: 'Sep 2026 to now',
      where: 'Tech Analyst, Deloitte',
      note: 'Turning data into decisions by making trusted information reusable across teams. Building AI agents for organisations to hand real work over to.',
    },
    {
      when: 'Oct 2024 to Oct 2026',
      where: 'Technical Lead, JuniFEUP',
      note: `Led the technical side of web and mobile projects (React, Node, React Native) in teams of 4 to 7 people, with GitLab CI/CD pipelines.`,
    },
    {
      when: 'Jun 2025 to Feb 2026',
      where: 'Earlier roles',
      note: 'Operations intern at Augusta Labs (Jan to Feb 2026). Growth at SpotGov (Oct to Dec 2025). AI data trainee at Upgraide (Jun to Aug 2025).',
    },
    {
      when: '2023 to 2026',
      where: 'Education',
      note: `FEUP, Informatics and Computing Engineering (LEIC). Completed.`,
    },
  ],

  toolbox: [
    { group: 'Languages', items: 'Rust, TypeScript, Python' },
    { group: 'AI', items: 'Ollama, local embeddings, vision models, Claude Code, LangGraph, Google ADK' },
    { group: 'App and web', items: 'Tauri, React, React Native, Node, Next.js, Tailwind, Framer Motion, Remotion' },
    { group: 'Data', items: 'SQLite (FTS5, sqlite-vec), PostgreSQL, Redis' },
    { group: 'Ship', items: 'Docker, GitHub Actions, GitLab CI/CD, Vercel, Render' },
  ],

  about: [
    'Hi, I am Beatriz. I build software with AI, and I try to measure whether it works before I say it does.',
    'Lately that means two projects. One is a search app that finds your files by what is inside them, and it runs entirely on your computer. The other turns AI papers into short explainer videos. Both keep decision logs, test sets and a list of open problems in the repository.',
    'By day I work at Deloitte, in financial services, on reusable data and AI agents.',
  ],

  ui: {
    htmlLang: 'en',
    homePath: '',
    switchTo: { label: 'Português (Brasil)', short: 'PT', href: '/pt/', lang: 'pt-BR' },
    navLabel: 'Sections',
    skip: 'Skip to content',
    agentsLabel: 'For agents. Copy it.',
    copy: 'copy',
    copied: 'copied',
    copyFail: 'select and copy',
    copyAria: 'Copy command: {cmd}',
    toolsHint: 'Collapsed sections are the overview. Open what you need.',
    expandAll: 'expand all',
    collapseAll: 'collapse all',
    sections: {
      work: { title: 'Work', sum: '{n} projects, both in progress. Limits shown.' },
      lab: { title: 'Lab', sum: '{n} smaller entries, newest first' },
      experience: { title: 'Experience', sum: 'Financial services. Education.' },
      toolbox: { title: 'Toolbox', sum: 'Languages, AI, app and web, data, ship' },
      about: { title: 'About', sum: 'Applied AI builder' },
      contact: { title: 'Contact', sum: 'Write to me' },
    },
    problem: 'Problem',
    approach: 'Approach',
    result: 'Result',
    limits: 'Limits',
    stack: 'Stack',
    status: { live: 'live', 'in progress': 'in progress', archived: 'archived', private: 'private' },
    privateRepo: 'repository is private',
    asMarkdown: 'as markdown',
    footerMarkdown: 'markdown',
    footerBuilt: 'Built by {name}. Updated {date}.',
    activityAria: '{n} public GitHub contributions in the last 12 months',
    activityText: '{n} public contributions, last 12 months. Updated {date}.',
    contactEmail: 'Email',
    openGithub: 'Open GitHub',
    openRepo: 'Open {name} repo',
    notFound: {
      title: '404 — Not in the index',
      h1: '404. Not in the index.',
      before: 'This page does not exist. Press / to search, or ',
      link: 'go home',
      after: '.',
    },
    palette: {
      aria: 'Command palette',
      placeholder: 'Type a command or a page name',
      command: 'Command',
      goTo: 'Go to {title}',
      section: 'section',
      open: 'open',
      viewAgent: 'View as agent',
      copyCmd: 'Copy llms.txt command',
      openRss: 'Open RSS',
      empty: 'No match for “{q}”. Try: work, lab, agent.',
      hint: 'Esc to close. Tip: press / anywhere on the page.',
    },
    agent: {
      aria: 'View as agent',
      intro: 'This is what an agent reads. Same facts, plain markdown.',
      copy: 'copy',
      copied: 'copied',
      human: 'View as human',
    },
    md: {
      updated: 'Updated',
      now: 'Now',
      facts: 'Facts',
      work: 'Work',
      lab: 'Lab',
      toolbox: 'Toolbox',
      about: 'About',
      contact: 'Contact',
      experience: 'Experience',
      problem: 'Problem',
      approach: 'Approach',
      result: 'Result',
      limits: 'Limits',
      statusPeriod: 'Status: {status}. Period: {period}.',
      proof: 'Proof: {big}, {label}.',
      stackLine: 'Stack: {stack}',
      noLinks: 'Links: none (private repository).',
      detail: 'Detail: {url}',
      limitsLine: 'Limits: {text}',
      activityFact: '{n} public GitHub contributions in the last 12 months (generated {date})',
      labIntro: 'Smaller things. Dated. Some unfinished.',
      email: 'Email',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      alsoWritten: 'Also written as: {name}.',
      llmsSummary:
        '{role}. Builds local-first AI software and AI content pipelines. This website lists projects with dates, numbers and known limits.',
      llmsMeta: 'Last updated: {date}. Dates use ISO 8601. Status labels: live, in progress, archived, private.',
      employer: 'The owner works at Deloitte, in financial services.',
      labLogLink: 'Lab log: Dated entries for smaller projects.',
      aboutLink: 'About: Short bio.',
      experienceLink: 'Experience: Roles and education.',
      contactLink: 'Contact: Email and links.',
      fullPage: 'Full page as markdown',
      source: 'Source',
      sourceLink: 'All public code.',
      optional: 'Optional',
      rssLink: 'RSS: Lab log feed.',
      rssTitle: '{name} — Lab',
      rssDesc: 'Dated entries for smaller projects.',
      statusLabel: 'Status',
    },
  },
};
