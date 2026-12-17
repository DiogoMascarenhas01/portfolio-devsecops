"use client";
import { useEffect, useRef } from "react";
import { InterceptLog } from "@/components/intercept-log";

export function ThreatMap() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leve = matchMedia("(pointer: coarse), (max-width: 767px)").matches || (navigator.hardwareConcurrency || 8) <= 4;
    let w = 0, h = 0, raf = 0, T = 0, giro = 0, cor = "", quadro = 0;
    const mouse = { x: 0, y: 0 }, cam = { x: 0, y: 0 };
    const pts = Array.from({ length: leve ? 60 : 150 }, (_, i, ) => ({ seed: Math.random() + i, periodo: 4 + Math.random() * 4 }));
    // r: 1 = borda do funil, 0 = garganta
    const proj = (a: number, r: number): [number, number] => {
      const raio = 8 + Math.pow(r, 1.9) * w * 0.72, fundo = 1 - Math.pow(r, 0.55);
      const px = cam.x * (1 - fundo * 0.7), py = cam.y * (1 - fundo * 0.7);
      return [w / 2 + px + Math.cos(a) * raio, h * 0.28 + fundo * h * 0.56 + py + Math.sin(a) * raio * (0.32 + cam.y * 0.0012)];
    };
    const size = () => {
      const d = (leve ? 1 : Math.min(devicePixelRatio, 1.25));
      w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!still) { T += dt; giro += dt * 0.04; }
      const k = 1 - Math.pow(0.02, dt);
      cam.x += ((still ? 0 : mouse.x * 38) - cam.x) * k;
      cam.y += ((still ? 0 : mouse.y * 26) - cam.y) * k;
      const pulso = 0.85 + 0.15 * Math.sin(T * 3.1) + 0.1 * Math.sin(T * 7.3);
      // tremor: deslocamento curto e rápido da cena inteira
      const tx = still ? 0 : Math.sin(T * 31) * 0.7 + Math.sin(T * 47.3) * 0.5;
      const ty = still ? 0 : Math.cos(T * 37) * 0.6 + Math.sin(T * 53.7) * 0.4;
      if (!cor || quadro++ % 30 === 0) cor = getComputedStyle(c).color;
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.translate(tx, ty);
      ctx.strokeStyle = cor; ctx.lineWidth = 1; ctx.globalAlpha = 0.1 + 0.07 * pulso;
      for (let i = 1; i <= 12; i++) {
        ctx.beginPath();
        for (let q = 0; q <= 64; q++) { const [x, y] = proj((q / 64) * Math.PI * 2, i / 12); if (q) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
      }
      for (let j = 0; j < 36; j++) {
        ctx.beginPath();
        for (let q = 0; q <= 24; q++) { const [x, y] = proj((j / 36) * Math.PI * 2 + giro, q / 24); if (q) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.stroke();
      }
      for (const p of pts) {
        for (let lag = 3; lag >= 0; lag--) {
          const vida = ((((T - lag * 0.05) / p.periodo + p.seed) % 1) + 1) % 1;
          const r = 1 - vida * vida;
          const ang = p.seed * 81.7 + 0.6 / Math.max(r, 0.12) + vida * 1.2 + giro;
          const [x, y] = proj(ang, r);
          ctx.fillStyle = vida > 0.92 ? "#fff3e6" : vida > 0.6 ? cor : "#ff2e3f";
          ctx.globalAlpha = (1 - lag / 4) * Math.min(1, vida / 0.08) * Math.min(1, (1 - vida) / 0.04);
          ctx.beginPath(); ctx.arc(x, y, 1.6 + vida * vida * 1.4 - lag * 0.25, 0, 7); ctx.fill();
        }
      }
      const [cx, cy] = proj(0, 0), R = 70 * pulso;
      const g = ctx.createRadialGradient(cx - 8, cy, 0, cx - 8, cy, R);
      g.addColorStop(0, "rgba(255,243,230,0.95)"); g.addColorStop(0.12, "rgba(255,107,26,0.55)"); g.addColorStop(1, "rgba(255,107,26,0)");
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(cx - 8 - R, cy - R, R * 2, R * 2);
      ctx.restore();
    };
    const loop = (now: number) => { if (now - last > (leve ? 40 : 30)) draw(now); raf = requestAnimationFrame(loop); };
    size();
    const move = (e: PointerEvent) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (still) draw(performance.now()); else if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(loop); }
    });
    io.observe(c);
    const rs = () => { if (c.clientWidth === w && leve) return; size(); if (still) draw(performance.now()); };
    addEventListener("resize", rs);
    addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", rs); removeEventListener("pointermove", move); };
  }, []);
  return (
    <section className="relative overflow-hidden border-t">
      <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full text-primary" />
      <div className="relative mx-auto max-w-7xl px-5 py-28">
        <p className="label">{"// mapa de ameaças"}<span className="cursor" aria-hidden="true" /></p>
        <h2 className="mt-5 max-w-4xl text-3xl font-semibold uppercase leading-tight md:text-5xl">Ataques vêm de todo lugar. Meu trabalho é que eles <span className="text-primary">parem aqui.</span></h2>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">Monitorar, detectar cedo e responder rápido: é assim que eu penso infraestrutura, código e pipeline.</p>
        <InterceptLog />
      </div>
    </section>
  );
}
