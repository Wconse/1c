import type { ReactNode } from "react";
import type { Block } from "../data/types";
import { CodeBlock } from "./CodeBlock";
import { Icon } from "./icons";
import { cn } from "../utils/cn";

/** Разбор лёгкой разметки: `код` и **жирный** */
export function Inline({ t }: { t: string }) {
  const parts = t.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("`") && p.endsWith("`")) {
          return (
            <code
              key={i}
              className="rounded bg-ink/8 px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-ember"
            >
              {p.slice(1, -1)}
            </code>
          );
        }
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {p.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

function Bullet() {
  return (
    <svg viewBox="0 0 8 8" className="mt-[9px] h-2 w-2 shrink-0" aria-hidden="true">
      <rect width="8" height="8" rx="1.5" className="fill-brand-deep" />
    </svg>
  );
}

export function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return (
        <p className="my-4 text-[16.5px] leading-[1.75] text-ink-soft">
          <Inline t={b.x} />
        </p>
      );

    case "h":
      return (
        <h2 className="mt-10 mb-4 flex items-center gap-3 font-display text-lg font-semibold tracking-tight text-ink md:text-xl">
          <span className="inline-block h-4 w-4 shrink-0 rotate-3 rounded-[3px] bg-brand shadow-[2px_2px_0_rgba(22,23,28,0.9)]" />
          <Inline t={b.x} />
        </h2>
      );

    case "list":
      return (
        <ul className="my-5 space-y-2.5">
          {b.x.map((item, i) => (
            <li key={i} className="flex gap-3 text-[16px] leading-[1.7] text-ink-soft">
              <Bullet />
              <span>
                <Inline t={item} />
              </span>
            </li>
          ))}
        </ul>
      );

    case "tip":
      return (
        <aside className="my-6 flex gap-3.5 rounded-md border-l-4 border-brand bg-brand-soft/70 px-4 py-4 md:px-5">
          <Icon name="bulb" className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" />
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-deep">
              {b.title ?? "Совет"}
            </p>
            <p className="mt-1.5 text-[15.5px] leading-[1.7] text-ink-soft">
              <Inline t={b.x} />
            </p>
          </div>
        </aside>
      );

    case "warn":
      return (
        <aside className="my-6 flex gap-3.5 rounded-md border-l-4 border-ember bg-ember-soft/80 px-4 py-4 md:px-5">
          <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-ember" />
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-ember">
              Важно
            </p>
            <p className="mt-1.5 text-[15.5px] leading-[1.7] text-ink-soft">
              <Inline t={b.x} />
            </p>
          </div>
        </aside>
      );

    case "biz":
      return (
        <aside className="relative my-7 overflow-hidden rounded-lg bg-coal px-5 py-5 text-paper md:px-6">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-brand" />
          <div className="absolute -right-6 -top-6 h-24 w-24 rotate-12 rounded-lg bg-dots-dark opacity-60" />
          <p className="flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
            <Icon name="briefcase" className="h-4 w-4" />
            Языком бизнеса
          </p>
          <p className="mt-2.5 text-[15.5px] leading-[1.75] text-[#d8d5cc]">
            <Inline t={b.x} />
          </p>
        </aside>
      );

    case "code":
      return <CodeBlock code={b.x} title={b.title} />;

    case "table":
      return (
        <div className="my-6 overflow-x-auto rounded-lg border border-line bg-cream shadow-sm">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="bg-coal text-brand">
                {b.head.map((h, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.12em]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, ri) => (
                <tr
                  key={ri}
                  className={cn(
                    "border-t border-line transition-colors hover:bg-brand-soft/50",
                    ri % 2 === 1 && "bg-paper/60"
                  )}
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={cn(
                        "px-4 py-3 align-top text-[14.5px] leading-[1.65]",
                        ci === 0 ? "font-semibold text-ink" : "text-ink-soft"
                      )}
                    >
                      <Inline t={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function Blocks({ blocks, className }: { blocks: Block[]; className?: string }) {
  return (
    <div className={className}>
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </div>
  );
}

export function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-mut">
      <span className="h-[3px] w-8 bg-brand" />
      {children}
    </p>
  );
}
