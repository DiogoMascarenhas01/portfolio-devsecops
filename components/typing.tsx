"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
export function Typing({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [s, setS] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    if (reduce) return;
    const w = words[s.i], full = s.n === w.length;
    const t = setTimeout(() => {
      if (!s.del && full) setS({ ...s, del: true });
      else if (s.del && s.n === 0) setS({ i: (s.i + 1) % words.length, n: 0, del: false });
      else setS({ ...s, n: s.n + (s.del ? -1 : 1) });
    }, !s.del && full ? 1600 : s.del ? 40 : 85);
    return () => clearTimeout(t);
  }, [s, words, reduce]);
  return <span>{reduce ? words[0] : words[s.i].slice(0, s.n)}<span className="cursor" aria-hidden="true" /></span>;
}
export function TypedLines({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  const total = lines.join("").length;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce || n >= total) return;
    const t = setTimeout(() => setN(n + 1), 38);
    return () => clearTimeout(t);
  }, [n, total, reduce]);
  return (
    <div className="space-y-1">
      {lines.map((l, idx) => {
        const before = lines.slice(0, idx).join("").length;
        return <p key={l} className="min-h-[1.25em]">{reduce ? l : l.slice(0, Math.max(0, n - before))}</p>;
      })}
    </div>
  );
}
