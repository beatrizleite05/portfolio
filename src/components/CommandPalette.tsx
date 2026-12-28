import { useEffect, useMemo, useRef, useState } from 'react';

type Cmd = { label: string; hint: string; run: () => void };
type Props = {
  sections: { id: string; title: string }[];
  links: { label: string; href: string }[];
  rss: string;
};

export default function CommandPalette({ sections, links, rss }: Props) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const prev = useRef<Element | null>(null);

  const cmds: Cmd[] = useMemo(
    () => [
      ...sections.map((s) => ({ label: `Go to ${s.title}`, hint: 'section', run: () => dispatchEvent(new CustomEvent('goto', { detail: s.id })) })),
      ...links.map((l) => ({ label: l.label, hint: 'open', run: () => window.open(l.href, '_blank', 'noopener') })),
      { label: 'View as agent', hint: 'a', run: () => dispatchEvent(new Event('agent:toggle')) },
      { label: 'Copy llms.txt command', hint: 'copy', run: () => dispatchEvent(new Event('copycmd')) },
      { label: 'Open RSS', hint: 'open', run: () => window.open(rss, '_blank', 'noopener') },
    ],
    [sections, links, rss],
  );
  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase()));

  const close = () => { setOpen(false); setQ(''); setSel(0); (prev.current as HTMLElement | null)?.focus?.(); };

  useEffect(() => {
    const typing = (t: EventTarget | null) => t instanceof HTMLElement && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable);
    const key = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing(e.target) && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault(); prev.current = document.activeElement; setOpen(true);
      } else if (e.key === 'Escape') setOpen(false);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => setSel(0), [q]);

  if (!open) return null;
  const run = (c?: Cmd) => { if (!c) return; close(); c.run(); };
  return (
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <input
          ref={input}
          value={q}
          placeholder="Type a command or a page name"
          aria-label="Command"
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === 'Enter') run(list[sel]);
          }}
        />
        {list.length ? (
          <ul role="listbox">
            {list.map((c, i) => (
              <li key={c.label} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={() => run(c)}>
                {c.label}<small>{c.hint}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">No match for “{q}”. Try: work, lab, agent.</p>
        )}
        <p className="hint">Esc to close. Tip: press / anywhere on the page.</p>
      </div>
    </div>
  );
}
