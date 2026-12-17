import Image from "next/image";
import fs from "node:fs";
import { Code2, Server, FlaskConical, Mail, ArrowDown, ArrowRight } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { EventHorizon } from "@/components/event-horizon";
import { ThreatMap } from "@/components/threat-map";
import { Stacks } from "@/components/stacks";
import { Compare } from "@/components/compare";
import { HeroName } from "@/components/hero-name";
import { Typing } from "@/components/typing";
import { Reveal } from "@/components/reveal";
import { Projects } from "@/components/projects";
import { Section, WorkbenchPanel, PostCards } from "@/components/sections";
import { CopyButton } from "@/components/copy";
import { buttonVariants as btn } from "@/components/ui/button";
import { certificacoes } from "@/data/certifications";
import { skills } from "@/data/skills";
import { site } from "@/data/site";
const words = ["DevSecOps", "AppSec", "Infra & NOC", "Pentest em formação"];
const passos = [["desenvolver", "sistemas e aplicações web"], ["monitorar", "redes, servidores e NOC"], ["proteger", "segurança no código e no pipeline"], ["documentar", "labs com evidências"]];
const pilares = [
  { i: Code2, t: "Dev que pensa em segurança", d: "Escrevo o código e sei onde ele quebra." },
  { i: Server, t: "Infra e monitoramento", d: "Experiência com infraestrutura e NOC no dia a dia." },
  { i: FlaskConical, t: "Labs com evidências", d: "Tudo documentado, com o que funciona e o que ainda estou validando." },
];
export default function Home() {
  const temCV = fs.existsSync(process.cwd() + "/public/cv.pdf");
  return (
    <>
      <div className="relative overflow-hidden">
        <div className="stars absolute inset-0" />
        <div className="hero-glow" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pb-20 pt-24 text-center md:pt-28">
          <div className="relative aspect-square w-full max-w-[min(430px,88vw)]">
            <EventHorizon />
            <div className="absolute inset-[18%] overflow-hidden rounded-full border border-white/20 shadow-[inset_0_0_30px_#000]">
              <Image src="/diogo-hd.jpg" alt="Foto de Diogo Mascarenhas" fill priority sizes="290px" className="object-cover object-top" />
            </div>
          </div>
          <p className="label relative z-10 -mt-[24%] rounded-full bg-black/70 px-4 py-1.5 !text-[#f4f1ec] backdrop-blur-sm sm:-mt-[108px]"><span className="text-primary">[</span> <Typing words={words} /> <span className="text-primary">]</span></p>
          <HeroName />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Desenvolvedor de Sistemas em Belém (PA), atuando com desenvolvimento, infraestrutura e monitoramento NOC. Me especializando em DevSecOps, Red Team e Pentest.</p>
          <p className="mt-5 inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-muted-foreground sm:text-[11px]"><i className="size-2 shrink-0 animate-pulse rounded-full bg-emerald-500" />ONLINE · ABERTO A OPORTUNIDADES EM DEVSECOPS E SEGURANÇA</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className={btn()} href={`mailto:${site.email}`}>Fale comigo <ArrowRight className="size-4" /></a>
            <a className={btn({ variant: "outline" })} href="#projetos">Ver projetos <ArrowDown className="size-4" /></a>
            {temCV && <a className={btn({ variant: "ghost" })} href="/cv.pdf" download>Baixar CV</a>}
            <a className={btn({ variant: "ghost" })} href={site.github} target="_blank" rel="noopener noreferrer"><Github />GitHub</a>
          </div>
          <ol className="mt-20 grid w-full grid-cols-2 border-y text-left lg:grid-cols-4">
            {passos.map(([t, d], k) => (
              <li key={t} className="px-4 py-6">
                <p className="label"><span className="text-muted-foreground">0{k + 1}</span> {t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <ThreatMap />
      <Compare />
      <Stacks />
      <Section rotulo="Por que me contratar" titulo="Segurança do commit à produção">
        <div className="grid gap-5 md:grid-cols-3">
          {pilares.map((p, k) => (
            <Reveal key={p.t} delay={k * .1}><div className="hud h-full p-6"><p.i className="size-6 text-primary" /><h3 className="mt-4 text-lg font-semibold">{p.t}</h3><p className="mt-2 text-sm text-muted-foreground">{p.d}</p></div></Reveal>
          ))}
        </div>
      </Section>
      {certificacoes.length > 0 && (
        <Section rotulo="Certificações" titulo="Credenciais">
          <div className="grid gap-5 md:grid-cols-3">
            {certificacoes.map((c) => (
              <div key={c.nome} className="hud flex items-center gap-4 p-5">
                {c.badge && <Image src={c.badge} alt={`Badge ${c.nome}`} width={88} height={88} />}
                <div><p className="font-mono text-[11px] uppercase text-primary">{c.emissor}</p><p className="font-semibold">{c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer">{c.nome}</a> : c.nome}</p><p className="font-mono text-xs text-muted-foreground">{c.data}</p></div>
              </div>))}
          </div>
        </Section>
      )}
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <Section rotulo="Experiência" titulo="Na linha de frente">
          <Reveal><div className="hud p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4"><h3 className="min-w-0 text-lg font-semibold">Desenvolvedor de Sistemas · Crenorte</h3><span className="shrink-0 whitespace-nowrap font-mono text-xs text-primary sm:pt-1.5">jan/2026 – atual</span></div>
            <p className="mt-3 text-sm text-muted-foreground">Desenvolvimento de sistemas, infraestrutura e monitoramento NOC.</p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Fora do trabalho</p>
            <p className="mt-2 text-sm text-muted-foreground">Projetos freelance de desenvolvimento web e home lab.</p>
          </div></Reveal>
          <Reveal delay={.1}><div className="hud mt-5 p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4"><h3 className="min-w-0 text-lg font-semibold">Estágio em Infraestrutura de TI · Farmácia de Manipulação Personale</h3><span className="shrink-0 whitespace-nowrap font-mono text-xs text-primary sm:pt-1.5">set/2025 – dez/2025</span></div>
            <p className="mt-3 text-sm text-muted-foreground">Monitoramento de redes e servidores, administração de Active Directory e atendimento de helpdesk.</p>
          </div></Reveal>
        </Section>
        <Section rotulo="Formação" titulo="Base acadêmica">
          <Reveal><ol className="border-l border-primary/30 pl-6">
            <li className="relative"><i className="absolute -left-[30px] top-1.5 size-3 rounded-full bg-primary ring-4 ring-primary/15" /><p className="text-lg font-semibold">Análise e Desenvolvimento de Sistemas</p><p className="mt-1 font-mono text-xs text-muted-foreground">Faci Wyden · 2024–2026</p></li>
          </ol></Reveal>
        </Section>
      </div>
      <Section rotulo="Tecnologias" titulo="Arsenal técnico">
        <div className="marquee"><div className="marquee-track">
          {[...skills, ...skills].map((s, k) => (
            <div key={k} aria-hidden={k >= skills.length}><div className={`h-full min-h-36 rounded-2xl border p-6 ${s.estudo ? "border-dashed border-primary/50" : "bg-card"}`}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-primary">{s.grupo}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{s.itens.map((t) => <li key={t} className="rounded-md bg-muted px-2 py-1 font-mono text-[11px]">{t}</li>)}</ul>
            </div></div>
          ))}
        </div></div>
      </Section>
      <Section id="projetos" rotulo="Artefatos" titulo="Labs em destaque"><Projects /></Section>
      <Section rotulo="Field notes" titulo="Lab Notes"><PostCards /></Section>
      <Section rotulo="Work in progress" titulo="Workbench"><Reveal><WorkbenchPanel /></Reveal></Section>
      <div className="relative overflow-hidden border-t"><div className="stars absolute inset-0" /><div className="hero-glow" /><div className="relative">
      <Section id="contato" rotulo="Aproximação final" titulo="Vamos conversar.">
        <p className="-mt-6 mb-10 text-muted-foreground">Aberto a oportunidades em DevSecOps e segurança da informação.</p>
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="hud p-6"><Mail className="size-5 text-primary" /><p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">E-mail</p><a className="mt-1 block break-all text-sm hover:text-primary" href={`mailto:${site.email}`}>{site.email}</a><CopyButton text={site.email} /></div>
          <a className="hud block p-6" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="size-5 text-primary" /><p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">LinkedIn</p><p className="mt-1 text-sm">/in/diogo-mascarenhassec</p></a>
          <a className="hud block p-6" href={site.github} target="_blank" rel="noopener noreferrer"><Github className="size-5 text-primary" /><p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">GitHub</p><p className="mt-1 text-sm">@DiogoMascarenhas01</p></a>
        </div>
      </Section>
      </div></div>
    </>
  );
}
