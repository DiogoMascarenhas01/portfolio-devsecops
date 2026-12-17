"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Search } from "lucide-react";
import { Github } from "./icons";
import { projetos, type Status } from "@/data/projects";
const filtros = ["todos", "concluído", "em andamento", "arquivado"] as const;
const dot: Record<Status, string> = { "concluído": "bg-emerald-500", "em andamento": "bg-amber-500", arquivado: "bg-zinc-500" };
const chip = (on: boolean) => `rounded-lg border px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors ${on ? "border-primary bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`;
export function Projects({ completo = false }: { completo?: boolean }) {
  const [status, setStatus] = useState<(typeof filtros)[number]>("todos");
  const [cat, setCat] = useState("todas");
  const [q, setQ] = useState("");
  const cats = ["todas", ...new Set(projetos.map((p) => p.categoria))];
  const list = projetos.filter((p) => (status === "todos" || p.status === status) && (cat === "todas" || p.categoria === cat) &&
    [p.titulo, p.problema, ...p.tags].join(" ").toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">{filtros.map((f) => <button key={f} className={chip(f === status)} aria-pressed={f === status} onClick={() => setStatus(f)}>{f}</button>)}</div>
      {completo && (
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-2">{cats.map((c) => <button key={c} className={chip(c === cat)} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
          <label className="flex max-w-md items-center gap-2 rounded-lg border bg-card px-3">
            <Search className="size-4 text-muted-foreground" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="buscar projeto ou tecnologia" aria-label="Buscar projetos" className="w-full bg-transparent py-2.5 font-mono text-sm outline-none" />
          </label>
        </div>
      )}
      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article key={p.titulo} layout initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .97 }}
              className={`hud flex flex-col p-6 ${p.destaque ? "lg:col-span-2" : ""}`}>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                <span className="text-primary">{p.categoria}{p.destaque && " · destaque"}</span>
                <span className="flex items-center gap-2 text-muted-foreground"><i className={`size-2 rounded-full ${dot[p.status]}`} />{p.status}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">{p.titulo}</h3>
              {p.exemplo && <p className="mt-2 w-fit rounded border border-dashed px-2 py-0.5 font-mono text-[10px] text-muted-foreground">exemplo · editar em /data/projects.ts</p>}
              <p className="mt-3 text-sm text-muted-foreground"><strong className="text-foreground">Problema:</strong> {p.problema}</p>
              <p className="mt-2 text-sm text-muted-foreground"><strong className="text-foreground">Evidência:</strong> {p.evidencia}</p>
              <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="rounded-md bg-muted px-2 py-1 font-mono text-[11px]">{t}</li>)}</ul>
              {(p.repo || p.demo) && (
                <div className="mt-auto flex gap-5 pt-5 font-mono text-xs">
                  {p.repo && <a className="flex items-center gap-1.5 hover:text-primary" href={p.repo} target="_blank" rel="noopener noreferrer"><Github />repositório</a>}
                  {p.demo && <a className="flex items-center gap-1.5 text-primary" href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4" />demo</a>}
                </div>)}
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      {!list.length && <p className="font-mono text-sm text-muted-foreground">Nenhum projeto com esse filtro.</p>}
    </div>
  );
}
