"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Menu, X, Moon, Sun } from "lucide-react";
import { Github, Linkedin } from "./icons";
import { Logo } from "./logo";
import { site } from "@/data/site";
const links = [["/", "INÍCIO"], ["/introducao", "SOBRE"], ["/projetos", "PROJETOS"], ["/workbench", "WORKBENCH"], ["/blog", "BLOG"]];
const sub = () => () => {};
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(sub, () => true, () => false);
  const dark = !mounted || resolvedTheme !== "light";
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  const icon = "rounded-md p-2 text-muted-foreground hover:text-primary transition-colors";
  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-7xl rounded-[28px] border border-primary/15 bg-card/95 md:bg-card/70 shadow-[0_8px_40px_-12px_color-mix(in_oklab,var(--primary)_35%,transparent)] md:backdrop-blur-xl md:inset-x-5 md:top-4">
      <div className="flex h-14 items-center justify-between pl-3 pr-2 md:pl-4">
        <Link href="/" className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider">
          <span className="grid size-9 place-items-center rounded-full border border-primary/40 bg-[#07060a] shadow-[0_0_16px_rgb(255_107_26/0.3)]"><Logo compacta className="size-7" /></span>
          <span>DIOGO<span className="text-primary">SEC</span></span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-6 xl:flex">
          {links.map(([h, l]) => (
            <Link key={h} href={h} aria-current={active(h) ? "page" : undefined}
              className={`border-b-2 py-1 font-mono text-xs tracking-widest transition-colors ${active(h) ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              {active(h) && <span aria-hidden="true">&gt;</span>}{l}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button className={icon} onClick={() => setTheme(dark ? "light" : "dark")} aria-label="Alternar tema">{dark ? <Moon className="size-4" /> : <Sun className="size-4" />}</button>
          <a className={`${icon} hidden sm:block`} href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
          <a className={`${icon} hidden sm:block`} href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <Link href="/#contato" className="ml-2 hidden rounded-full bg-primary px-5 py-2.5 text-xs font-semibold tracking-wider text-white shadow-[0_0_28px_color-mix(in_oklab,var(--primary)_55%,transparent)] transition-opacity hover:opacity-90 sm:block">CONTATO</Link>
          <button className={`${icon} xl:hidden`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menu móvel" className="flex flex-col border-t px-5 py-3 xl:hidden">
          {[...links, ["/#contato", "CONTATO"]].map(([h, l]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className={`py-3 font-mono text-xs tracking-widest ${active(h) ? "text-primary" : "text-muted-foreground"}`}>{l}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
