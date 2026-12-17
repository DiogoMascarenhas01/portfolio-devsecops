"use client";
import { useState } from "react";
import Link from "next/link";
type P = { slug: string; titulo: string; categoria: string; data: string; resumo: string };
const cats = ["todos", "appsec", "cloud", "pentest", "noc"];
export function PostsList({ posts }: { posts: P[] }) {
  const [c, setC] = useState("todos");
  const list = posts.filter((p) => c === "todos" || p.categoria === c);
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">{cats.map((x) => <button key={x} aria-pressed={x === c} onClick={() => setC(x)} className={`rounded-lg border px-4 py-2 font-mono text-[11px] uppercase tracking-widest ${x === c ? "border-primary bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}>{x}</button>)}</div>
      <div className="grid gap-5 md:grid-cols-2">{list.map((p) => (
        <Link key={p.slug} href={`/blog/${p.slug}`} className="hud block p-6">
          <div className="flex justify-between font-mono text-[11px] uppercase"><span className="text-primary">{p.categoria}</span><span className="text-muted-foreground">{p.data.split("-").reverse().join("/")}</span></div>
          <h2 className="mt-4 text-lg font-semibold">{p.titulo}</h2><p className="mt-2 text-sm text-muted-foreground">{p.resumo}</p>
        </Link>))}</div>
      {!list.length && <p className="font-mono text-sm text-muted-foreground">Nenhum post nessa categoria ainda.</p>}
    </>
  );
}
