import { useEffect, useMemo, useState } from "react";
import { tokenize, type Token } from "./Highlight";
import { cn } from "../utils/cn";

interface TypingCodeProps {
  code: string;
  speed?: number;
  className?: string;
}

/** Окно кода 1С, «печатающее» само себя — подпись героя курса */
export function TypingCode({ code, speed = 26, className }: TypingCodeProps) {
  const flat = useMemo(() => {
    const arr: { ch: string; c: string }[] = [];
    for (const t of tokenize(code)) {
      for (const ch of t.s) arr.push({ ch, c: t.c });
    }
    return arr;
  }, [code]);

  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const [n, setN] = useState(reduced ? flat.length : 0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setN((prev) => (prev >= flat.length ? prev : prev + 1));
    }, speed);
    return () => clearInterval(id);
  }, [flat.length, speed, reduced]);

  useEffect(() => {
    if (reduced) return;
    if (n >= flat.length) {
      const t = setTimeout(() => setN(0), 3600);
      return () => clearTimeout(t);
    }
  }, [n, flat.length, reduced]);

  const visible = useMemo(() => {
    const out: Token[] = [];
    let cur: Token | null = null;
    const limit = Math.min(n, flat.length);
    for (let i = 0; i < limit; i++) {
      const f = flat[i];
      if (!cur || cur.c !== f.c) {
        cur = { s: f.ch, c: f.c };
        out.push(cur);
      } else {
        cur.s += f.ch;
      }
    }
    return out;
  }, [n, flat]);

  const done = n >= flat.length;

  return (
    <pre
      className={cn(
        "overflow-x-auto whitespace-pre px-5 py-5 font-mono text-[13px] leading-[1.75] text-[#d8d5cc] md:text-[13.5px]",
        className
      )}
    >
      <code>
        {visible.map((t, i) =>
          t.c === "p" ? (
            <span key={i}>{t.s}</span>
          ) : (
            <span key={i} className={`tk-${t.c}`}>
              {t.s}
            </span>
          )
        )}
        <span
          className={cn(
            "caret ml-0.5 inline-block h-[1.15em] w-[8px] translate-y-[3px] rounded-[2px] bg-brand",
            done && !reduced && "opacity-70"
          )}
        />
      </code>
    </pre>
  );
}
