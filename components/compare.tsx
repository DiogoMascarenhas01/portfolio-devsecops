"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

type Nivel = "BAIXO" | "MÉDIO" | "ALTO" | "CRÍT";
const alertas: [Nivel, string, string][] = [
  ["ALTO", "Login suspeito", "vpn-01"],
  ["MÉDIO", "Tráfego de saída incomum", "srv-db-02"],
  ["CRÍT", "Chave de API exposta no commit", "repo/api"],
  ["BAIXO", "Falha de MFA", "usuario.07"],
  ["CRÍT", "Renomeação em massa de arquivos", "fileshare-01"],
  ["MÉDIO", "Nova conta admin criada", "dc-01"],
  ["ALTO", "Dependência com CVE crítica", "package.json"],
  ["BAIXO", "Port scan de host interno", "10.0.4.22"],
  ["CRÍT", "Exclusão de backup solicitada", "backup-02"],
];
const cores: Record<Nivel, string> = {
  BAIXO: "bg-foreground/10 text-muted-foreground",
  "MÉDIO": "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  ALTO: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  "CRÍT": "bg-red-500/15 text-red-600 dark:text-red-400",
};
const incidentes = [
  ["Secret bloqueado antes do merge", "repo/api", "41 ms"],
  ["Dependência vulnerável atualizada", "package.json", "63 ms"],
  ["SQL injection barrada pelo SAST", "pull request", "18 ms"],
  ["Imagem insegura rejeitada", "docker build", "120 ms"],
  ["Conta admin indevida removida", "dc-01", "27 ms"],
];
const etapas = ["detectar", "rastrear", "isolar", "corrigir"];
const dois = (n: number) => String(n).padStart(2, "0");
const rotulo = "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground";
const valor = "mt-2 font-mono text-lg leading-none tabular-nums sm:text-2xl";

function Sem({ vivo }: { vivo: boolean }) {
  const [t, setT] = useState(0);
  const [horas, setHoras] = useState<Record<number, string>>({});
  useEffect(() => {
    if (!vivo) return;
    let n = t;
    const id = setInterval(() => {
      n += 1;
      const atual = n;
      setT(atual);
      setHoras((h) => ({ ...h, [atual]: new Date().toLocaleTimeString("pt-BR", { hour12: false }) }));
    }, 380);
    return () => clearInterval(id);
  }, [vivo]); // eslint-disable-line react-hooks/exhaustive-deps
  const s = t * 2347;
  const ids = Array.from({ length: 9 }, (_, k) => t + 8 - k);
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4">
        <div><p className={rotulo}>incidente aberto</p><p className={`${valor} text-red-500`} data-testid="timer">{Math.floor(s / 86400)}d {dois(Math.floor((s % 86400) / 3600))}:{dois(Math.floor((s % 3600) / 60))}:{dois(s % 60)}</p></div>
        <div className="text-right"><p className={rotulo}>alertas não lidos</p><p className={`${valor} text-orange-500 dark:text-[#ff8a5c]`}>{(1284 + t).toLocaleString("pt-BR")}</p></div>
      </div>
      <ul className="h-[19rem] overflow-hidden font-mono text-[11px] [mask-image:linear-gradient(180deg,#000_55%,transparent)] sm:text-xs">
        <AnimatePresence initial={false} mode="popLayout">
          {ids.map((id) => {
            const [nivel, texto, onde] = alertas[id % alertas.length];
            return (
              <motion.li key={id} layout initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}
                className="grid h-[2.1rem] grid-cols-[3.9rem_3.4rem_1fr] items-center gap-2 border-b sm:grid-cols-[4.4rem_3.6rem_1fr] sm:gap-3">
                <span className="tabular-nums text-muted-foreground">{horas[id - 8] ?? "--:--:--"}</span>
                <span className={`w-fit rounded px-1.5 py-0.5 text-[9px] tracking-wider ${cores[nivel]}`}>{nivel}</span>
                <span className="truncate">{texto} <span className="text-muted-foreground">· {onde}</span></span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      <p className="flex items-center gap-3 rounded-full bg-red-500/10 px-4 py-2.5 font-mono text-xs text-red-600 dark:text-red-400">
        <i className="size-2 animate-pulse rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />Ransomware se espalhando
        <span className="ml-auto tabular-nums">{Math.min(46, 3 + Math.floor(t / 4))} máquinas</span>
      </p>
    </div>
  );
}

function Com({ vivo }: { vivo: boolean }) {
  const [i, setI] = useState(0);
  const [etapa, setEtapa] = useState(0);
  useEffect(() => {
    if (!vivo) return;
    const fim = etapa >= etapas.length;
    const id = setTimeout(() => {
      if (fim) { setI((x) => x + 1); setEtapa(0); } else setEtapa((e) => e + 1);
    }, fim ? 1400 : 520);
    return () => clearTimeout(id);
  }, [vivo, etapa]);
  const [texto, onde, tempo] = incidentes[i % incidentes.length];
  const pronto = etapa >= etapas.length;
  const feitos = [1, 2, 3, 4].map((k) => ({ id: i - k, dados: incidentes[(i - k + incidentes.length * 4) % incidentes.length] }));
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4">
        <div><p className={rotulo}>tudo limpo</p><p className={`${valor} flex items-center gap-2 text-emerald-600 dark:text-emerald-400`}><i className="size-2 animate-pulse rounded-full bg-current" />Protegido</p></div>
        <div className="text-right"><p className={rotulo}>tratados hoje</p><p className={valor} data-testid="tratados">{i + 3}</p></div>
      </div>
      <div className="relative min-h-[9.75rem] overflow-hidden rounded-2xl border bg-foreground/[0.03] p-5">
        <span aria-hidden="true" className={`pointer-events-none absolute -right-16 -top-16 size-48 rounded-full blur-2xl transition-colors duration-700 ${pronto ? "bg-emerald-400/15" : "bg-primary/15"}`} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={i} className="relative" initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(6px)" }} transition={{ duration: 0.45, ease: "easeOut" }}>
            <p className="flex items-baseline justify-between gap-3"><span>{texto}</span><span className="shrink-0 font-mono text-[11px] text-muted-foreground">{onde}</span></p>
            <ol className="mt-5 grid grid-cols-4 gap-2">
              {etapas.map((e, k) => (
                <li key={e} className="flex min-w-0 flex-col gap-2">
                  <span className="relative h-1 overflow-hidden rounded-full bg-foreground/10">
                    <motion.span className="absolute inset-y-0 left-0 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" initial={false} animate={{ width: k < etapa ? "100%" : "0%" }} transition={{ duration: 0.52, ease: "linear" }} />
                  </span>
                  <span className={`truncate font-mono text-[8px] uppercase tracking-wider transition-colors duration-300 sm:text-[9px] sm:tracking-[0.2em] ${k < etapa ? "text-foreground" : "text-muted-foreground"}`}>{e}</span>
                </li>
              ))}
            </ol>
            <p className={`mt-4 flex items-center gap-2 font-mono text-xs text-emerald-600 transition-opacity duration-300 dark:text-emerald-400 ${pronto ? "opacity-100" : "opacity-0"}`}><Check className="size-3.5" aria-hidden="true" />Contido em {tempo}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <ul className="flex h-[9.6rem] flex-col overflow-hidden font-mono text-[11px] sm:text-xs">
        <AnimatePresence initial={false}>
          {feitos.map(({ id, dados }) => (
            <motion.li key={id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "2.4rem" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex shrink-0 items-center gap-3 border-b">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"><Check className="size-3" aria-hidden="true" /></span>
              <span className="truncate text-muted-foreground">{dados[0]}</span>
              <span className="ml-auto shrink-0 tabular-nums text-muted-foreground">{dados[2]}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function Resultados({ itens, bom }: { itens: [string, string][]; bom?: boolean }) {
  return (
    <dl className="mt-auto grid grid-cols-3 gap-3 border-t pt-6">
      {itens.map(([l, v]) => (
        <div key={l} className="flex flex-col justify-between">
          <dt className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">{l}</dt>
          <dd className={`font-display mt-2 text-xl font-semibold uppercase leading-none sm:text-3xl ${bom ? "text-primary" : "text-red-500"}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const card = "relative flex min-w-0 flex-col gap-7 overflow-hidden rounded-[28px] border bg-card/70 p-5 sm:p-9";
const selo = "w-fit rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white";

export function Compare() {
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref, { amount: 0.1 });
  const parado = useReducedMotion();
  const vivo = visivel && !parado;
  return (
    <section id="comparativo" className="relative overflow-hidden border-t py-24">
      <div className="stars absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="text-center">
          <p className="label">{"// mesmo ataque, dois desfechos"}</p>
          <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-semibold leading-tight md:text-6xl">Um commit vulnerável. Dois finais bem <span className="bg-gradient-to-r from-[#ffc9a0] to-primary bg-clip-text text-transparent">diferentes.</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">A mesma falha chega em duas empresas hoje à noite. Uma só olha pra segurança depois do deploy. A outra tem DevSecOps desde o primeiro commit.</p>
        </div>
        <div ref={ref} className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className={card}>
            <span aria-hidden="true" className="pointer-events-none absolute -left-24 -top-32 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(255_46_77/0.16),transparent)]" />
            <span className={`${selo} relative bg-red-500`}>sem devsecops</span>
            <div className="relative"><Sem vivo={vivo} /></div>
            <Resultados itens={[["tempo p/ resolver", "9 dias"], ["máquinas afetadas", "46"], ["arquivos perdidos", "2.140"]]} />
          </div>
          <div className={card}>
            <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_26/0.16),transparent)]" />
            <span className={`${selo} relative bg-primary`}>com devsecops</span>
            <div className="relative"><Com vivo={vivo} /></div>
            <Resultados bom itens={[["tempo p/ resolver", "4 min"], ["máquinas afetadas", "1"], ["arquivos perdidos", "0"]]} />
          </div>
        </div>
        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">cenário ilustrativo · dados simulados</p>
      </div>
    </section>
  );
}
