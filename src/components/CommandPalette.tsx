import { useEffect, useMemo, useRef, useState } from 'react';

type Cmd = { label: string; hint: string; run: () => void };
type PaletteUI = {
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
type Props = {
  ui: PaletteUI;
  sections: { id: string; title: string }[];
  links: { label: string; href: string }[];
  rss: string;
};

export default function CommandPalette({ sections, links, rss, ui }: Props) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const prev = useRef<Element | null>(null);

  const cmds: Cmd[] = useMemo(
    () => [
      ...sections.map((s) => ({
        label: ui.goTo.replace('{title}', s.title),
        hint: ui.section,
        run: () => dispatchEvent(new CustomEvent('goto', { detail: s.id })),
      })),
      ...links.map((l) => ({ label: l.label, hint: ui.open, run: () => window.open(l.href, '_blank', 'noopener') })),
      { label: ui.viewAgent, hint: 'a', run: () => dispatchEvent(new Event('agent:toggle')) },
      { label: ui.copyCmd, hint: 'copy', run: () => dispatchEvent(new Event('copycmd')) },
      { label: ui.openRss, hint: ui.open, run: () => window.open(rss, '_blank', 'noopener') },
    ],
    [sections, links, rss, ui],
  );
  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase()));

  const close = () => {
    setOpen(false);
    setQ('');
    setSel(0);
    (prev.current as HTMLElement | null)?.focus?.();
  };

  useEffect(() => {
    const typing = (t: EventTarget | null) =>
      t instanceof HTMLElement && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable);
    const key = (e: KeyboardEvent) => {
      if (
        (e.key === 'k' && (e.metaKey || e.ctrlKey)) ||
        (e.key === '/' && !typing(e.target) && !e.metaKey && !e.ctrlKey)
      ) {
        e.preventDefault();
        prev.current = document.activeElement;
        setOpen(true);
      } else if (e.key === 'Escape') setOpen(false);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => setSel(0), [q]);

  if (!open) return null;
  const run = (c?: Cmd) => {
    if (!c) return;
    close();
    c.run();
  };
  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label={ui.aria}>
        <input
          ref={input}
          value={q}
          placeholder={ui.placeholder}
          aria-label={ui.command}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setSel((s) => Math.min(s + 1, list.length - 1));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setSel((s) => Math.max(s - 1, 0));
            }
            if (e.key === 'Enter') run(list[sel]);
          }}
        />
        {list.length ? (
          <ul role="listbox">
            {list.map((c, i) => (
              <li
                key={c.label}
                role="option"
                aria-selected={i === sel}
                onMouseEnter={() => setSel(i)}
                onClick={() => run(c)}
              >
                {c.label}
                <small>{c.hint}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">{ui.empty.replace('{q}', q)}</p>
        )}
        <p className="hint">{ui.hint}</p>
      </div>
    </div>
  );
}
