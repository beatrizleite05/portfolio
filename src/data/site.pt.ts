// Versão em português (pt-br). Termos técnicos ficam em inglês. Use "website", não "site".
// Fatos, links e números vêm de site.ts. Aqui só mudam os textos.
import { en, type Content } from './site';

const proj = (slug: string) => en.projects.find((p) => p.slug === slug)!;

export const pt: Content = {
  person: { ...en.person },

  hero: {
    headline: 'Construo com AI e anoto o que funciona e o que não funciona.',
    sub: 'Agora estou construindo um pipeline que transforma papers de AI em vídeos curtos. Antes, um app de busca que acha seus arquivos pelo que está dentro deles.',
    stats: [
      { value: '123', label: 'commits no WhatTheFile' },
      { value: '56', label: 'queries de eval registradas' },
    ],
  },

  now: 'paper-em-video: Phase 0 concluída (o pipeline funciona de ponta a ponta com uma voz de teste). Próximo: primeiro teste com voz real.',

  projects: [
    {
      ...proj('whatthefile'),
      period: 'abr 2026 a jun 2026 (último commit em 16 jun 2026)',
      value: 'Encontre um arquivo pelo que ele significa. Tudo roda no seu computador.',
      proof: { big: '0,714', label: 'Recall@10, 56 queries, 3 mai 2026, antes do retrabalho do retrieval' },
      problem: 'O nome do arquivo não diz o que há dentro. Você lembra do conteúdo, não do nome.',
      approach: [
        'Extrai texto de PDF, DOCX, XLSX, CSV, TXT, MD e imagens (OCR, mais um vision model para as imagens).',
        'Indexa com SQLite full-text search e embeddings locais. Ordena com reciprocal rank fusion.',
        'Roda todos os modelos pelo Ollama. Sem cloud, sem API key.',
      ],
      result:
        'Baseline registrada: Recall@10 0,714, MRR 0,662, NDCG@10 0,676, medidos em 56 queries escritas à mão em 3 mai 2026, antes do retrabalho do retrieval. A medição depois do retrabalho ainda não foi publicada.',
      limits: [
        'Ainda sem release público. O alvo é macOS e Windows. Nenhum instalador foi publicado.',
        'Os resultados semânticos eram fracos. O retrabalho achou a causa: faltavam task prefixes no modelo de embedding.',
        'Embeddings locais marcaram 0,596 de NDCG@3, contra 0,736 de um modelo cloud. O projeto aceita isso em nome da privacidade.',
        'Precisa do Ollama e de vários GB de modelos.',
      ],
      links: [
        { label: 'Código', href: proj('whatthefile').links[0].href },
        { label: 'Decision log', href: proj('whatthefile').links[1].href },
      ],
    },
    {
      ...proj('paper-em-video'),
      period: 'dez 2026 até agora',
      value: 'Um pipeline que transforma um paper de AI em um vídeo curto, animado e passo a passo.',
      proof: { big: '8', label: 'etapas do pipeline. O CI renderiza um episódio de exemplo a cada push.' },
      problem: 'Quem desenvolve encontra um paper de AI pela primeira vez e desiste na matemática.',
      approach: [
        'Etapas fixas, com contratos de arquivo e cache por hash. Todo arquivo é validado contra um schema.',
        'O Claude Code escreve as etapas criativas. Eu reviso o brief e o roteiro.',
        'O Remotion renderiza a partir de um storyboard em JSON que só usa elementos de um catálogo fixo.',
      ],
      result:
        'Ainda sem resultado. A Phase 0 funciona de ponta a ponta com uma voz de teste. A voz real e o primeiro paper de verdade vêm a seguir.',
      limits: [
        'Um episódio de exemplo, escrito à mão.',
        'A voz real ainda não foi testada.',
        'O render nativo no macOS falha dentro de ~/Documents, então renderizo em um container.',
        'O repositório é privado.',
      ],
      stack: 'TypeScript, Remotion, zod, pnpm, Docker, GitHub Actions. ElevenLabs planejado para a voz.',
    },
  ],

  lab: [
    { ...en.lab[0], note: 'Phase 0 concluída. Próximo: primeiro teste com voz real.', tag: 'privado' },
    {
      ...en.lab[1],
      note: 'Removi três módulos core mortos. Um query parser, uma única fonte de verdade para media types.',
    },
    { ...en.lab[2], note: 'Primeira eval registrada. Recall@10 0,714, MRR 0,662, 56 queries.' },
    {
      ...en.lab[3],
      note: 'Design de agente para encontrar leads. Plano de arquitetura e esqueleto de backend em FastAPI.',
    },
    { ...en.lab[4], note: 'Previsão de tendências de tópicos com dados de creators. Notebooks. Só MVP.' },
    { ...en.lab[5], note: 'Website de agência de marketing, Next.js 15. No ar.' },
  ],

  experience: [
    {
      when: 'set 2026 até agora',
      where: 'Tech Analyst, Deloitte',
      note: 'Transformo dados em decisões, tornando informação confiável reutilizável entre equipes. Construo AI agents para que organizações deleguem trabalho real.',
    },
    {
      when: 'out 2024 a out 2026',
      where: 'Technical Lead, JuniFEUP',
      note: `Liderei a parte técnica de projetos web e mobile (React, Node, React Native) em equipes de 4 a 7 pessoas, com pipelines de CI/CD no GitLab.`,
    },
    {
      when: 'jun 2025 a fev 2026',
      where: 'Cargos anteriores',
      note: 'Estágio em Operations na Augusta Labs (jan a fev 2026). Growth na SpotGov (out a dez 2025). AI data trainee na Upgraide (jun a ago 2025).',
    },
    {
      when: '2023 a 2026',
      where: 'Formação',
      note: `FEUP, Informatics and Computing Engineering (LEIC). Concluído.`,
    },
  ],

  toolbox: [
    { group: 'Linguagens', items: en.toolbox[0].items },
    { group: 'AI', items: en.toolbox[1].items },
    { group: 'App e web', items: en.toolbox[2].items },
    { group: 'Dados', items: en.toolbox[3].items },
    { group: 'Ship', items: en.toolbox[4].items },
  ],

  about: [
    'Oi, eu sou a Beatriz. Construo software com AI e tento medir se funciona antes de dizer que funciona.',
    'Nos últimos meses, foram dois projetos. Um é um app de busca que acha seus arquivos pelo que está dentro deles e roda inteiro no seu computador. O outro transforma papers de AI em vídeos curtos de explicação. Os dois têm decision logs, test sets e uma lista de problemas em aberto no repositório.',
    'No dia a dia, trabalho na Deloitte, em serviços financeiros, com dados reutilizáveis e AI agents.',
  ],

  ui: {
    htmlLang: 'pt-BR',
    homePath: '/pt',
    switchTo: { label: 'English', short: 'EN', href: '/', lang: 'en' },
    navLabel: 'Seções',
    skip: 'Pular para o conteúdo',
    agentsLabel: 'Para agents. Copie.',
    copy: 'copiar',
    copied: 'copiado',
    copyFail: 'selecione e copie',
    copyAria: 'Copiar o comando: {cmd}',
    toolsHint: 'As seções fechadas são a visão geral. Abra o que precisar.',
    expandAll: 'abrir tudo',
    collapseAll: 'fechar tudo',
    sections: {
      work: { title: 'Projetos', sum: '{n} projetos, os dois em andamento. Limites à mostra.' },
      lab: { title: 'Lab', sum: '{n} entradas menores, da mais nova para a mais antiga' },
      experience: { title: 'Experiência', sum: 'Serviços financeiros. Formação.' },
      toolbox: { title: 'Toolbox', sum: 'Linguagens, AI, app e web, dados, ship' },
      about: { title: 'Sobre', sum: 'Applied AI builder' },
      contact: { title: 'Contato', sum: 'Escreva para mim' },
    },
    problem: 'Problema',
    approach: 'Abordagem',
    result: 'Resultado',
    limits: 'Limites',
    stack: 'Stack',
    status: { live: 'no ar', 'in progress': 'em andamento', archived: 'arquivado', private: 'privado' },
    privateRepo: 'o repositório é privado',
    asMarkdown: 'em markdown',
    footerMarkdown: 'markdown',
    footerBuilt: 'Feito por {name}. Atualizado em {date}.',
    activityAria: '{n} contribuições públicas no GitHub nos últimos 12 meses',
    activityText: '{n} contribuições públicas, últimos 12 meses. Atualizado em {date}.',
    contactEmail: 'E-mail',
    openGithub: 'Abrir o GitHub',
    openRepo: 'Abrir o repo {name}',
    notFound: {
      title: '404 — Fora do índice',
      h1: '404. Fora do índice.',
      before: 'Esta página não existe. Aperte / para buscar, ou ',
      link: 'volte ao início',
      after: '.',
    },
    palette: {
      aria: 'Paleta de comandos',
      placeholder: 'Digite um comando ou o nome de uma página',
      command: 'Comando',
      goTo: 'Ir para {title}',
      section: 'seção',
      open: 'abrir',
      viewAgent: 'Ver como agent',
      copyCmd: 'Copiar o comando do llms.txt',
      openRss: 'Abrir o RSS',
      empty: 'Nada encontrado para “{q}”. Tente: projetos, lab, agent.',
      hint: 'Esc fecha. Dica: aperte / em qualquer lugar da página.',
    },
    agent: {
      aria: 'Ver como agent',
      intro: 'Isto é o que um agent lê. Os mesmos fatos, em markdown simples.',
      copy: 'copiar',
      copied: 'copiado',
      human: 'Ver como pessoa',
    },
    md: {
      updated: 'Atualizado',
      now: 'Agora',
      facts: 'Fatos',
      work: 'Projetos',
      lab: 'Lab',
      toolbox: 'Toolbox',
      about: 'Sobre',
      contact: 'Contato',
      experience: 'Experiência',
      problem: 'Problema',
      approach: 'Abordagem',
      result: 'Resultado',
      limits: 'Limites',
      statusPeriod: 'Status: {status}. Período: {period}.',
      proof: 'Prova: {big}, {label}.',
      stackLine: 'Stack: {stack}',
      noLinks: 'Links: nenhum (repositório privado).',
      detail: 'Detalhe: {url}',
      limitsLine: 'Limites: {text}',
      activityFact: '{n} contribuições públicas no GitHub nos últimos 12 meses (gerado em {date})',
      labIntro: 'Coisas menores. Com data. Algumas inacabadas.',
      email: 'E-mail',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      alsoWritten: 'Também escrito como: {name}.',
      llmsSummary:
        '{role}. Constrói software de AI local-first e pipelines de conteúdo com AI. Este website lista projetos com datas, números e limites conhecidos.',
      llmsMeta: 'Última atualização: {date}. As datas seguem ISO 8601. Status: live, in progress, archived, private.',
      employer: 'A dona do website trabalha na Deloitte, em serviços financeiros.',
      labLogLink: 'Lab log: Entradas com data dos projetos menores.',
      aboutLink: 'Sobre: Bio curta.',
      experienceLink: 'Experiência: Cargos e formação.',
      contactLink: 'Contato: E-mail e links.',
      fullPage: 'Página inteira em markdown',
      source: 'Fonte',
      sourceLink: 'Todo o código público.',
      optional: 'Opcional',
      rssLink: 'RSS: Feed do Lab log.',
      rssTitle: '{name} — Lab',
      rssDesc: 'Entradas com data dos projetos menores.',
      statusLabel: 'Status',
    },
  },
};
