import Link from "next/link";
import { workbench } from "@/data/workbench";
import { getPosts } from "@/lib/posts";
import { Reveal } from "./reveal";
export function Section({ id, rotulo, titulo, children, h1 = false }: { id?: string; rotulo: string; titulo: string; children: React.ReactNode; h1?: boolean }) {
  const H = h1 ? "h1" : "h2";
  return (
    <section id={id} className={`mx-auto max-w-7xl px-5 ${h1 ? "pb-20 pt-32" : "py-20"}`}>
      <Reveal>
        <p className="label">{"// "}{rotulo}</p>
        <H className="mb-10 mt-4 text-3xl font-semibold md:text-5xl">{titulo}</H>
      </Reveal>
      {children}
    </section>
  );
}
export function WorkbenchPanel({ full = false }: { full?: boolean }) {
  return (
    <div className="hud overflow-hidden font-mono">
      <div className="flex items-center justify-between border-b px-5 py-3 text-xs">
        <span className="text-muted-foreground">~/diogo/active</span>
        <span className="flex items-center gap-2 text-primary"><i className="size-2 animate-pulse rounded-full bg-primary" />live</span>
      </div>
      {workbench.map((w) => (
        <div key={w.repo} className="grid gap-3 border-b px-5 py-4 md:grid-cols-[1fr_11rem_5rem] md:items-center">
          <div>
            <p className="text-sm"><span className="text-primary">$</span> {w.repo}</p>
            <p className="mt-1 font-sans text-sm text-muted-foreground">{w.desc}</p>
            {full && <p className="mt-2 text-[11px] text-muted-foreground">{w.branch} · {w.commits ?? "[n]"} commits</p>}
          </div>
          <div className="flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${w.progresso ?? 0}%` }} /></div>
            <span className="text-xs text-primary">{w.progresso ?? "--"}%</span>
          </div>
          <span className="text-xs text-muted-foreground md:text-right">{w.data}</span>
        </div>
      ))}
      <div className="flex justify-between px-5 py-4 text-xs"><span><span className="text-primary">❯</span> git status --all<span className="cursor" aria-hidden="true" /></span><span className="hidden text-muted-foreground sm:block">press enter to run</span></div>
    </div>
  );
}
export function PostCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {getPosts().map((p) => (
        <Link key={p.slug} href={`/blog/${p.slug}`} className="hud block p-6">
          <div className="flex justify-between font-mono text-[11px] uppercase tracking-wider"><span className="text-primary">{p.categoria}</span><span className="text-muted-foreground">{p.data.split("-").reverse().join("/")}</span></div>
          <h3 className="mt-4 text-lg font-semibold">{p.titulo}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{p.resumo}</p>
          <p className="mt-4 font-mono text-xs text-primary">ler mais →</p>
        </Link>
      ))}
    </div>
  );
}
