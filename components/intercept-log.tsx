"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

const ataques = [
  ["Botnet flood", "Lagos"], ["SQL injection", "Singapura"], ["Ransomware loader", "Roterdã"],
  ["Credential stuffing", "São Paulo"], ["Brute force SSH", "Belém"], ["Port scan", "Frankfurt"],
  ["XSS", "Tóquio"], ["Phishing kit", "Bogotá"], ["Path traversal", "Toronto"], ["C2 beacon", "Sydney"],
];
const ms = [10, 34, 21, 8, 17, 27, 12, 41, 15, 23];
type Linha = { id: number; hora: string };
const agora = () => new Date().toLocaleTimeString("pt-BR", { hour12: false });

export function InterceptLog() {
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref);
  const parado = useReducedMotion();
  const [total, setTotal] = useState(0);
  const [linhas, setLinhas] = useState<Linha[]>(() => [4, 3, 2, 1, 0].map((id) => ({ id, hora: "--:--:--" })));

  // contagem sobe de 0 até o alvo quando a seção aparece
  const iniciou = useRef(false);
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    if (!visivel || iniciou.current) return;
    iniciou.current = true;
    let raf = 0, t0 = 0;
    const passo = (t: number) => {
      t0 ||= t;
      const k = parado ? 1 : Math.min(1, (t - t0) / 2200);
      setTotal(Math.round(48213 * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(passo); else setPronto(true);
    };
    raf = requestAnimationFrame(passo);
    return () => { cancelAnimationFrame(raf); iniciou.current = false; };
  }, [visivel, parado]);

  // depois disso, entra um evento novo a cada ~1,6 s
  useEffect(() => {
    if (!visivel || !pronto || parado) return;
    const t = setInterval(() => {
      setLinhas((l) => [{ id: l[0].id + 1, hora: agora() }, ...l].slice(0, 5));
      setTotal((n) => n + 1 + Math.floor(Math.random() * 4));
    }, 1600);
    return () => clearInterval(t);
  }, [visivel, pronto, parado]);

  return (
    <div ref={ref} className="mt-24 max-w-lg">
      <p className="label !text-muted-foreground">bloqueados · simulação</p>
      <p className="font-display mt-2 text-5xl font-semibold tabular-nums md:text-6xl" data-testid="contador">{total.toLocaleString("pt-BR")}</p>
      <p className="label mt-10 flex items-center gap-2 !text-muted-foreground"><i className="size-1.5 animate-pulse rounded-full bg-red-500" />log de interceptação</p>
      <ul className="mt-4 flex h-[11.25rem] flex-col overflow-hidden font-mono text-[11px] sm:text-xs">
        <AnimatePresence initial={false} mode="popLayout">
          {linhas.map((l, k) => {
            const [nome, origem] = ataques[l.id % ataques.length];
            return (
              <motion.li key={l.id} layout={!parado}
                initial={{ opacity: 0, y: -18, filter: "blur(6px)" }}
                animate={{ opacity: 1 - k * 0.16, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}
                className="grid h-9 shrink-0 grid-cols-[3.9rem_1fr_auto] items-center gap-2 border-t sm:grid-cols-[4.4rem_1fr_auto] sm:gap-3">
                <span className="tabular-nums text-muted-foreground">{l.hora}</span>
                <span className="truncate">{nome} <span className="text-muted-foreground">· {origem}</span></span>
                <span className="tabular-nums text-emerald-600 dark:text-emerald-400">Bloqueado {ms[l.id % ms.length]}ms</span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
