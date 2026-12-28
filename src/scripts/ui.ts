// Comportamentos sem framework. O site continua legível sem JavaScript.

function openSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el instanceof HTMLDetailsElement) el.open = true;
  el.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });
  try {
    history.replaceState(null, '', '#' + id);
  } catch {
    /* ignora */
  }
}

// nav sticky ganha fundo ao rolar
const nav = document.querySelector('.nav');
addEventListener('scroll', () => nav?.classList.toggle('stuck', scrollY > 30), { passive: true });

// abrir e fechar todas as seções
document.querySelectorAll<HTMLButtonElement>('[data-all]').forEach((b) =>
  b.addEventListener('click', () => {
    const open = b.dataset.all === 'open';
    document.querySelectorAll<HTMLDetailsElement>('details.sec').forEach((d) => (d.open = open));
  }),
);

// links de âncora abrem a seção
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const id = a?.getAttribute('href')?.slice(1);
  if (!a || !id) return;
  const t = document.getElementById(id);
  if (t instanceof HTMLDetailsElement) {
    e.preventDefault();
    openSection(id);
  }
});
if (location.hash) {
  const t = document.getElementById(location.hash.slice(1));
  if (t instanceof HTMLDetailsElement) t.open = true;
}

// ir para uma seção (usado pela paleta de comandos)
addEventListener('goto', (e) => openSection((e as CustomEvent<string>).detail));

// copiar comando
document.querySelectorAll<HTMLElement>('[data-copy]').forEach((el) => {
  const go = async () => {
    const em = el.querySelector('em');
    const label = el.dataset.copyLabel ?? 'copy';
    try {
      await navigator.clipboard.writeText(el.dataset.copy ?? '');
      if (em) em.textContent = el.dataset.copied ?? 'copied';
    } catch {
      if (em) em.textContent = el.dataset.copyFail ?? 'select and copy';
    }
    setTimeout(() => {
      if (em) em.textContent = label;
    }, 1600);
  };
  el.addEventListener('click', go);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      go();
    }
  });
});
addEventListener('copycmd', () => document.querySelector<HTMLElement>('[data-copy]')?.click());
