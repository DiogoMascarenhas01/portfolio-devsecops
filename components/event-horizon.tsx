"use client";
import { useEffect, useRef } from "react";

// Anel de acreção animado em volta da foto + estrelas
export function EventHorizon() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leve = matchMedia("(pointer: coarse), (max-width: 767px)").matches || (navigator.hardwareConcurrency || 8) <= 4;
    let s = 0, raf = 0, cor = "", quadro = 0;
    const arcs = Array.from({ length: leve ? 100 : 160 }, () => ({
      r: 0.355 + Math.pow(Math.random(), 1.8) * 0.135, a: Math.random() * Math.PI * 2,
      len: 0.12 + Math.random() * 0.55, v: 0.12 + Math.random() * 0.4,
      w: 0.6 + Math.random() * 1.6, tilt: (Math.random() - 0.5) * 0.14,
    }));
    const size = () => {
      const d = Math.min(devicePixelRatio, leve ? 1.25 : 1.5);
      s = c.clientWidth; c.width = s * d; c.height = s * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = (now: number) => {
      const t = still ? 0 : now / 1000, m = s / 2;
      if (!cor || quadro++ % 30 === 0) cor = getComputedStyle(c).color;
      ctx.clearRect(0, 0, s, s);
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createRadialGradient(m, m, s * 0.3, m, m, s * 0.5);
      g.addColorStop(0, cor); g.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.14; ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
      ctx.lineCap = "round";
      for (const p of arcs) {
        const a = p.a + t * p.v, r = p.r * s, hot = 1 - (p.r - 0.355) / 0.135;
        ctx.strokeStyle = hot > 0.82 ? "#fff3e6" : cor;
        ctx.globalAlpha = 0.2 + hot * 0.65; ctx.lineWidth = p.w;
        ctx.beginPath(); ctx.ellipse(m, m, r, r * (1 - Math.abs(p.tilt)), p.tilt, a, a + p.len); ctx.stroke();
      }
      // brilho em camadas: mesmo visual do shadowBlur, por uma fração do custo
      ctx.beginPath(); ctx.arc(m, m, s * 0.348, 0, Math.PI * 2);
      for (const [lw, al] of [[26, 0.04], [14, 0.07], [6, 0.16]]) {
        ctx.strokeStyle = cor; ctx.lineWidth = lw; ctx.globalAlpha = al; ctx.stroke();
      }
      ctx.globalAlpha = 0.95; ctx.strokeStyle = "#fff3e6"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.globalAlpha = 1;
    };
    let last = 0;
    const loop = (now: number) => { if (now - last > (leve ? 48 : 32)) { draw(now); last = now; } raf = requestAnimationFrame(loop); };
    size();
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (still) draw(0); else if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(c);
    const rs = () => { if (c.clientWidth === s) return; size(); draw(0); };
    addEventListener("resize", rs);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", rs); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-primary" />;
}
