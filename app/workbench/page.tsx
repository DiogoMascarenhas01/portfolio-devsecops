import { Section, WorkbenchPanel } from "@/components/sections";
import { workbench, atividade } from "@/data/workbench";
export const metadata = { title: "Workbench" };
export default function Page() {
  const p = workbench.map((w) => w.progresso).filter((x): x is number => x !== null);
  return (
    <Section h1 rotulo="Work in progress" titulo="Workbench">
      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <WorkbenchPanel full />
        <aside className="space-y-6">
          <div className="hud p-6"><h2 className="font-mono text-xs uppercase tracking-widest text-primary">Stats</h2>
            <p className="mt-4 text-3xl font-bold">{workbench.length}</p><p className="text-xs text-muted-foreground">projetos ativos</p>
            <p className="mt-4 text-3xl font-bold">{p.length ? Math.round(p.reduce((a, b) => a + b, 0) / p.length) : "--"}%</p><p className="text-xs text-muted-foreground">progresso médio</p></div>
          <div className="hud p-6"><h2 className="font-mono text-xs uppercase tracking-widest text-primary">Atividade recente</h2>
            <ul className="mt-4 space-y-4">{atividade.map((a) => <li key={a.texto}><p className="text-sm">{a.texto}</p><p className="font-mono text-[11px] text-muted-foreground">{a.quando}</p></li>)}</ul></div>
        </aside>
      </div>
    </Section>
  );
}
