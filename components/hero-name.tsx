"use client";
import { Fragment, useEffect, useRef, useState } from "react";

const palavras = ["Diogo", "Mascarenhas."];
const letras = palavras.join(" ");
const meio = Math.floor(letras.length / 2);
const glifos = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@<>/";
const sorteia = () => glifos[Math.floor(Math.random() * glifos.length)];

export function HeroName() {
  const h1 = useRef<HTMLHeadingElement>(null);
  const spans = useRef<(HTMLSpanElement | null)[]>([]);
  const ocupadas = useRef(new Set<number>());
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const [ativo, setAtivo] = useState(false);

  const embaralha = (i: number, duracao: number) => {
    const el = spans.current[i];
    if (!el || letras[i] === " " || ocupadas.current.has(i)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ocupadas.current.add(i);
    el.style.width = `${el.offsetWidth}px`;
    const fim = performance.now() + duracao;
    const passo = () => {
      if (performance.now() < fim) {
        el.textContent = sorteia();
        const t = setTimeout(() => { timers.current.delete(t); passo(); }, 55);
        timers.current.add(t);
      } else {
        el.textContent = letras[i]; el.style.width = ""; ocupadas.current.delete(i);
      }
    };
    passo();
  };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pendentes = timers.current;
    let glitch: ReturnType<typeof setInterval>;
    let iniciado = false;
    const depois = (ms: number, fn: () => void) => {
      const t = setTimeout(() => { pendentes.delete(t); fn(); }, ms);
      pendentes.add(t);
    };
    const inicia = () => {
      if (iniciado || document.getElementById("boot-screen")) return;
      iniciado = true;
      obs.disconnect();
      setAtivo(true);
      depois(300, () => {
        for (let i = 0; i < letras.length; i++)
          embaralha(i, 380 + (Math.abs(i - meio) / Math.max(meio, 1)) * 900);
      });
      glitch = setInterval(() => {
        const el = h1.current;
        if (!el || document.hidden) return;
        el.classList.add("glitch");
        depois(420, () => el.classList.remove("glitch"));
        for (let k = 0; k < 3; k++) embaralha(Math.floor(Math.random() * letras.length), 300 + 90 * k);
      }, 3800);
    };
    const obs = new MutationObserver(inicia);
    obs.observe(document.body, { childList: true, subtree: true });
    depois(0, inicia);
    return () => {
      obs.disconnect(); clearInterval(glitch);
      pendentes.forEach(clearTimeout); pendentes.clear();
    };
  }, []);

  return (
    <h1 ref={h1} aria-label="Diogo Mascarenhas" className="hero-nome relative z-10 mt-4 text-[clamp(2.1rem,9.2vw,3.75rem)] font-semibold leading-none sm:text-6xl lg:text-7xl">
      {palavras.map((p, w) => {
        const base = palavras.slice(0, w).reduce((t, x) => t + x.length + 1, 0);
        return (
          <Fragment key={p}>
            {w > 0 && " "}
            <span aria-hidden="true" className={`inline-block whitespace-nowrap ${w ? "text-primary" : ""}`}>
              {p.split("").map((c, j) => (
                <span key={j} className={`inline-block ${ativo ? "hero-letter" : ""}`} style={{ animationDelay: `${350 + 50 * Math.abs(base + j - meio)}ms` }}>
                  <span ref={(el) => { spans.current[base + j] = el; }} className="inline-block text-center" onPointerEnter={() => embaralha(base + j, 320)}>{c}</span>
                </span>
              ))}
            </span>
          </Fragment>
        );
      })}
    </h1>
  );
}
