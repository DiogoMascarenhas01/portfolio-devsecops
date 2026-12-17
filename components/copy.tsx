"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
export function CopyButton({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1800); } catch {} }}
      className="mt-4 flex items-center gap-2 rounded-lg border border-primary/50 px-3 py-1.5 font-mono text-xs text-primary hover:bg-primary/10">
      {ok ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}<span aria-live="polite">{ok ? "copiado" : "copiar"}</span>
    </button>
  );
}
