import { useEffect, useRef, useState } from 'react';

export default function AgentView({ md }: { md: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const prev = useRef<Element | null>(null);

  useEffect(() => {
    const toggle = () => setOpen((o) => { if (!o) prev.current = document.activeElement; return !o; });
    const key = (e: KeyboardEvent) => {
      const t = e.target;
      const typing = t instanceof HTMLElement && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable);
      if (e.key === 'Escape') setOpen(false);
      else if (e.key === 'a' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey && !document.querySelector('.palette')) toggle();
    };
    addEventListener('agent:toggle', toggle); addEventListener('keydown', key);
    return () => { removeEventListener('agent:toggle', toggle); removeEventListener('keydown', key); };
  }, []);
  useEffect(() => { if (open) btn.current?.focus(); else (prev.current as HTMLElement | null)?.focus?.(); }, [open]);

  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="agent" role="dialog" aria-modal="true" aria-label="View as agent">
        <header>
          <span>This is what an agent reads. Same facts, plain markdown.</span>
          <button
            onClick={async () => { try { await navigator.clipboard.writeText(md); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* ignora */ } }}
          >{copied ? 'copied' : 'copy'}</button>
          <button ref={btn} onClick={() => setOpen(false)}>View as human</button>
        </header>
        <pre>{md}</pre>
      </div>
    </div>
  );
}
