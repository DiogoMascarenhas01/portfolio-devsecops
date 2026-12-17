import { Logo } from "@/components/logo";
import { EventHorizon } from "@/components/event-horizon";
import { ciber, programacao } from "@/data/stacks";

function Linha({ itens, inverso }: { itens: typeof ciber; inverso?: boolean }) {
  return (
    <div className="flex overflow-hidden">
      <div className={`glide ${inverso ? "glide-inv" : ""}`}>
        {[0, 1].map((copia) => (
          <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0 gap-4 pr-4">
            {itens.map((s) => (
              <li key={s.nome} className="tile">
                {s.path
                  ? <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8" fill="currentColor"><path d={s.path} /></svg>
                  : <span aria-hidden="true" className="font-display grid h-8 place-items-center text-xl font-semibold">{s.nome.split(" ").length > 1 ? s.nome.split(" ").map((p) => p[0]).join("") : s.nome.slice(0, 2)}</span>}
                <span className="font-mono text-[10px] leading-tight text-muted-foreground">{s.nome}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Stacks() {
  return (
    <section id="stacks" className="relative overflow-hidden border-t py-24">
      <div className="stars absolute inset-0" />
      <div className="relative text-center">
        <p className="label">{"// cibersegurança + programação"}</p>
        <h2 className="mx-auto mt-5 max-w-3xl px-5 text-3xl font-semibold md:text-5xl">Minha stack, <span className="text-primary">blindada.</span></h2>
      </div>
      <p className="label relative mt-16 text-center !text-muted-foreground">cibersegurança</p>
      <div className="stack-mask relative mt-4"><Linha itens={ciber} /></div>
      <div className="relative my-2 flex justify-center">
        <div className="relative aspect-square w-full max-w-[min(300px,80vw)]">
          <EventHorizon />
          <div className="absolute inset-[18%] grid place-items-center rounded-full bg-[radial-gradient(circle,#140904,#07060a)]">
            <Logo className="boot-logo size-[82%]" />
          </div>
        </div>
      </div>
      <div className="stack-mask relative"><Linha itens={programacao} inverso /></div>
      <p className="label relative mt-4 text-center !text-muted-foreground">programação</p>
      <p className="relative mx-auto mt-12 max-w-xl px-5 text-center text-muted-foreground">As tecnologias e ferramentas que uso no desenvolvimento e que estudo e pratico em segurança, do código ao pentest.</p>
    </section>
  );
}
