"use client";
import { useEffect, useRef } from "react";

// Linhas de circuito correndo sobre a grade do hero
const CELL = 56;
type Trilha = { pts: [number, number][]; t: number; vel: number };

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, ctx = c?.getContext("2d");
    if (!c || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, h = 0, raf = 0, last = performance.now(), cor = "", quadro = 0;
    let trilhas: Trilha[] = [];
    const nova = (): Trilha => {
      let x = Math.floor(Math.random() * (w / CELL)) * CELL, y = Math.floor(Math.random() * (h / CELL)) * CELL;
      const pts: [number, number][] = [[x, y]];
      let horizontal = Math.random() < 0.5;
      for (let i = 0, n = 1 + Math.floor(Math.random() * 2); i < n; i++) {
        const d = (1 + Math.floor(Math.random() * 3)) * CELL * (Math.random() < 0.5 ? -1 : 1);
        if (horizontal) x += d; else y += d;
        pts.push([x, y]); horizontal = !horizontal;
      }
      return { pts, t: 0, vel: 0.18 + Math.random() * 0.22 };
    };
    const size = () => {
      const d = 1;
      if (w && c.clientWidth === w) return;
      w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      trilhas = Array.from({ length: Math.min(22, Math.ceil((w * h) / 55000)) }, () => ({ ...nova(), t: Math.random() }));
    };
    const draw = (now: number) => {
      if (now - last < 32) { raf = requestAnimationFrame(draw); return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, w, h);
      if (!cor || quadro++ % 30 === 0) cor = getComputedStyle(c).color;
      ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineWidth = 1.5;
      trilhas.forEach((tr, k) => {
        tr.t += dt * tr.vel;
        if (tr.t >= 1) { trilhas[k] = nova(); return; }
        const alpha = Math.sin(tr.t * Math.PI);
        const lens = tr.pts.slice(1).map((p, i) => Math.abs(p[0] - tr.pts[i][0]) + Math.abs(p[1] - tr.pts[i][1]));
        let resta = lens.reduce((a, b) => a + b, 0) * Math.min(1, tr.t * 1.8);
        let [hx, hy] = tr.pts[0];
        ctx.globalAlpha = alpha * 0.28; ctx.beginPath(); ctx.moveTo(hx, hy);
        for (let i = 0; i < lens.length && resta > 0; i++) {
          const f = Math.min(1, resta / lens[i]), [ax, ay] = tr.pts[i], [bx, by] = tr.pts[i + 1];
          hx = ax + (bx - ax) * f; hy = ay + (by - ay) * f;
          ctx.lineTo(hx, hy); resta -= lens[i];
        }
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.12; ctx.beginPath(); ctx.arc(hx, hy, 11, 0, 7); ctx.fill();
        ctx.globalAlpha = alpha * 0.65; ctx.beginPath(); ctx.arc(hx, hy, 3, 0, 7); ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(draw); }
    });
    size(); io.observe(c);
    addEventListener("resize", size);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full text-foreground [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />;
}
