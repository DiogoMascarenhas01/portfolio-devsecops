import Image from "next/image";
import { Section } from "@/components/sections";
export const metadata = { title: "Sobre" };
const comp = [["AppSec"], ["CI/CD Security"], ["Infra & Hardening"], ["Monitoramento / NOC"], ["Pentest", "em estudo"], ["Red Team", "em estudo"]];
export default function Page() {
  return (
    <>
      <Section h1 rotulo="Introdução" titulo="Sobre mim">
        <div className="grid items-center gap-10 md:grid-cols-[320px_1fr]">
          <div className="hud mx-auto w-full max-w-[320px] p-3"><div className="relative aspect-square overflow-hidden rounded-md"><Image src="/diogo-hd.jpg" alt="Foto de Diogo Mascarenhas" fill sizes="320px" className="object-cover object-top" priority /></div></div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Sou <strong className="text-foreground">Diogo Mascarenhas</strong>, Desenvolvedor de Sistemas em Belém (PA). Trabalho com desenvolvimento, infraestrutura e monitoramento NOC.</p>
            <p>Estou me especializando em cibersegurança, com foco em DevSecOps, Red Team e Pentest: levar a segurança para dentro do código e do pipeline, e não deixar para o final.</p>
            <p className="font-mono text-sm">Formação: <span className="text-primary">Análise e Desenvolvimento de Sistemas · Faci Wyden · 2024–2026</span></p>
          </div>
        </div>
      </Section>
      <Section rotulo="Competências" titulo="Onde eu atuo">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {comp.map(([n, s]) => <div key={n} className="hud p-6"><h3 className="font-semibold">{n}</h3>{s && <p className="mt-2 w-fit rounded border border-dashed border-primary/50 px-2 py-0.5 font-mono text-[10px] uppercase text-primary">{s}</p>}</div>)}
        </div>
      </Section>
    </>
  );
}
