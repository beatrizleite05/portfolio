import { useEffect, useRef, useState } from 'react';

type AgentUI = { aria: string; intro: string; copy: string; copied: string; human: string };

export default function AgentView({ md, ui }: { md: string; ui: AgentUI }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const prev = useRef<Element | null>(null);

  useEffect(() => {
    const toggle = () =>
      setOpen((o) => {
        if (!o) prev.current = document.activeElement;
        return !o;
      });
    const key = (e: KeyboardEvent) => {
      const t = e.target;
      const typing = t instanceof HTMLElement && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable);
      if (e.key === 'Escape') setOpen(false);
      else if (e.key === 'a' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey && !document.querySelector('.palette'))
        toggle();
    };
    addEventListener('agent:toggle', toggle);
    addEventListener('keydown', key);
    return () => {
      removeEventListener('agent:toggle', toggle);
      removeEventListener('keydown', key);
    };
  }, []);
  useEffect(() => {
    if (open) btn.current?.focus();
    else (prev.current as HTMLElement | null)?.focus?.();
  }, [open]);

  if (!open) return null;
  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="agent" role="dialog" aria-modal="true" aria-label={ui.aria}>
        <header>
          <span>{ui.intro}</span>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(md);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              } catch {
                /* ignora */
              }
            }}
          >
            {copied ? ui.copied : ui.copy}
          </button>
          <button ref={btn} onClick={() => setOpen(false)}>
            {ui.human}
          </button>
        </header>
        <pre>{md}</pre>
      </div>
    </div>
  );
}
