"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "./logo";
import { EventHorizon } from "./event-horizon";

const etapas = [
  [0, "Inicializando núcleo de segurança..."],
  [25, "Estabelecendo conexões criptografadas..."],
  [50, "Ativando sistemas de detecção de ameaças..."],
  [70, "Carregando portfólio..."],
  [88, "Sistema pronto para operação..."],
] as const;
const DURACAO = 3500; // ms

export function BootScreen() {
  const reduce = useReducedMotion();
  const [p, setP] = useState(0);
  const [aberta, setAberta] = useState(true);

  useEffect(() => {
    if (!aberta) return;
    const total = reduce ? 400 : DURACAO;
    const inicio = Date.now();
    document.body.style.overflow = "hidden";
    const id = setInterval(() => {
      const t = Math.min(1, (Date.now() - inicio) / total);
      setP(Math.round(t * 100));
      if (t === 1) { clearInterval(id); setTimeout(() => setAberta(false), 300); }
    }, 40);
    return () => { clearInterval(id); document.body.style.overflow = ""; };
  }, [aberta, reduce]);

  const msg = [...etapas].reverse().find(([min]) => p >= min)![1];
  return (
    <AnimatePresence>
      {aberta && (
        <motion.div id="boot-screen" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#07060a] px-6 text-[#f4f1ec]">
          <noscript><style>{`#boot-screen{display:none}`}</style></noscript>
          <div className="stars absolute inset-0 [--foreground:#f4f1ec]" />
          <div className="hero-glow" />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }}
            className="relative aspect-square w-full max-w-[min(320px,38svh)] [--primary:#ff6b1a]">
            <EventHorizon />
            <div className="absolute inset-[18%] grid place-items-center rounded-full bg-[radial-gradient(circle,#140904,#07060a)]">
              <Logo className="boot-logo size-[82%]" />
            </div>
          </motion.div>
          <div className="relative mt-2 flex w-full max-w-[360px] flex-col items-center">
            <p className="boot-nome font-display text-4xl font-semibold tracking-[0.08em]">DIOGO<b>SEC</b></p>
            <p className="mt-4 min-h-8 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#9c97a3]"><span className="text-[#ff6b1a]">[ </span>{msg}<span className="text-[#ff6b1a]"> ]</span></p>
            <div role="progressbar" aria-label="Carregando portfólio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p}
              className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-[#f4f1ec]/10">
              <div className="h-full rounded-full bg-[#ff6b1a] shadow-[0_0_14px_#ff6b1a]" style={{ width: `${p}%` }} />
            </div>
            <div className="mt-3 flex w-full justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9c97a3]"><span>boot</span><span className="tabular-nums text-[#f4f1ec]">{p}%</span></div>
            <ul className="mt-8 grid w-full grid-cols-3 border-y border-[#f4f1ec]/10">
              {["SECURITY", "NETWORK", "MONITOR"].map((m, i) => {
                const on = p >= (i + 1) * 30;
                return (
                  <li key={m} className="flex flex-col items-center gap-2 py-4 font-mono text-[10px] tracking-[0.16em]">
                    <span aria-hidden="true" className={`size-1.5 rounded-full transition-all duration-500 ${on ? "bg-[#ff6b1a] shadow-[0_0_10px_#ff6b1a]" : "bg-[#f4f1ec]/20"}`} />
                    <span className={`transition-colors duration-500 ${on ? "text-[#f4f1ec]" : "text-[#9c97a3]"}`}><span className="text-[#ff6b1a]">0{i + 1}</span> {m}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
