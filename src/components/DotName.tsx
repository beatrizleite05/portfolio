import { useEffect, useRef } from 'react';

type Pt = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

export default function DotName({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box_ = box.current!,
      canvas = cv.current!,
      ring_ = ring.current!;
    const c = canvas.getContext('2d')!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    if (fine) box_.classList.add('fine');
    let pts: Pt[] = [],
      w = 0,
      h = 0,
      dpr = 1,
      raf = 0,
      mx = -999,
      my = -999,
      visible = true,
      dead = false;
    const css = (v: string) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

    async function build() {
      const r = box_.getBoundingClientRect();
      if (!r.width) return;
      try {
        await document.fonts.load('500 100px "Geist Variable"');
      } catch {
        /* usa a fonte do sistema */
      }
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const o = off.getContext('2d')!;
      o.fillStyle = '#000';
      o.textBaseline = 'middle';
      o.textAlign = 'center';
      const family = '"Geist Variable", system-ui, sans-serif';
      const lines = w < 520 && text.includes(' ') ? text.split(' ') : [text];
      o.font = `500 100px ${family}`;
      const widest = Math.max(...lines.map((l) => o.measureText(l).width));
      const fs = Math.min((100 * (w * 0.96)) / widest, (h * 0.8) / lines.length);
      o.font = `500 ${fs}px ${family}`;
      lines.forEach((l, i) => o.fillText(l, w / 2, h * 0.52 + (i - (lines.length - 1) / 2) * fs * 1.05));
      const d = o.getImageData(0, 0, w, h).data,
        step = Math.max(6, Math.round(w / 190));
      pts = [];
      for (let y = 0; y < h; y += step)
        for (let x = 0; x < w; x += step)
          if (d[((y | 0) * (w | 0) + (x | 0)) * 4 + 3] > 128) pts.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
      cancelAnimationFrame(raf);
      draw();
      if (!reduce) loop();
    }

    function draw() {
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      const ink = css('--ink'),
        accent = css('--accent');
      for (const p of pts) {
        const m = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
        c.fillStyle = m > 5 ? accent : ink;
        c.globalAlpha = m > 5 ? 1 : 0.9;
        c.fillRect(p.x, p.y, 2.2, 2.2);
      }
      c.globalAlpha = 1;
    }
    function loop() {
      if (dead) return;
      if (visible && !document.hidden) {
        const R = 110;
        for (const p of pts) {
          const dx = p.x - mx,
            dy = p.y - my,
            d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1,
              f = (1 - d / R) * 7;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
          p.vx += (p.hx - p.x) * 0.06;
          p.vy += (p.hy - p.y) * 0.06;
          p.vx *= 0.84;
          p.vy *= 0.84;
          p.x += p.vx;
          p.y += p.vy;
        }
        draw();
      }
      raf = requestAnimationFrame(loop);
    }

    const move = (e: PointerEvent) => {
      const r = box_.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const leave = () => {
      mx = my = -999;
      ring_.style.opacity = '0';
    };
    const ringMove = (e: PointerEvent) => {
      if (!fine) return;
      ring_.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      ring_.style.opacity = box_.matches(':hover') ? '1' : '0';
    };
    const down = () => ring_.classList.add('press'),
      up = () => ring_.classList.remove('press');
    box_.addEventListener('pointermove', move);
    box_.addEventListener('pointerleave', leave);
    addEventListener('pointermove', ringMove);
    addEventListener('pointerdown', down);
    addEventListener('pointerup', up);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(box_);
    let t = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = window.setTimeout(build, 150);
    });
    ro.observe(box_);
    build();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      box_.removeEventListener('pointermove', move);
      box_.removeEventListener('pointerleave', leave);
      removeEventListener('pointermove', ringMove);
      removeEventListener('pointerdown', down);
      removeEventListener('pointerup', up);
    };
  }, [text]);

  return (
    <>
      <div className="hero" ref={box} aria-hidden="true">
        <canvas ref={cv} />
      </div>
      <div className="ring" ref={ring} aria-hidden="true" />
    </>
  );
}
