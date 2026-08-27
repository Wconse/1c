import { useMemo, useState } from "react";
import { GLOSSARY } from "../data/glossary";
import { Icon } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { Inline, SectionKicker } from "../components/Blocks";

export function GlossaryPage({ navigate }: { navigate: (to: string) => void }) {
  const [q, setQ] = useState("");

  const groups = useMemo(() => {
    const filtered = GLOSSARY.filter(
      (t) =>
        t.term.toLowerCase().includes(q.trim().toLowerCase()) ||
        t.def.toLowerCase().includes(q.trim().toLowerCase())
    ).sort((a, b) => a.term.localeCompare(b.term, "ru"));
    const map = new Map<string, typeof filtered>();
    for (const t of filtered) {
      const letter = t.term[0].toUpperCase();
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(t);
    }
    return [...map.entries()];
  }, [q]);

  const total = GLOSSARY.length;
  const shown = groups.reduce((s, [, items]) => s + items.length, 0);

  return (
    <div className="mx-auto max-w-[980px] px-5 pb-20 pt-8 md:px-8">
      <button
        onClick={() => navigate("")}
        className="group flex items-center gap-2 text-[13px] font-semibold text-mut transition-colors hover:text-ink"
      >
        <Icon name="arrow-left" className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        К программе
      </button>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionKicker>Справочник</SectionKicker>
          <h1 className="mt-3 font-display text-[clamp(1.5rem,3.6vw,2.3rem)] font-bold tracking-tight text-ink">
            Словарь 1С-ника
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            Термины, которые звучат в каждом ТЗ, на каждом собеседовании и в каждой второй
            строчке документации. Показано {shown} из {total}.
          </p>
        </div>
        <label className="relative block w-full max-w-sm">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-mut" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Найти термин… (например, «регистр»)"
            className="w-full rounded-lg border-2 border-line bg-cream py-3 pl-11 pr-4 text-[14px] text-ink outline-none transition-all placeholder:text-mut focus:border-brand-deep focus:shadow-[4px_4px_0_#ffc924]"
          />
        </label>
      </div>

      {groups.length === 0 && (
        <div className="mt-16 rounded-xl border-2 border-dashed border-line bg-cream px-6 py-14 text-center">
          <p className="font-display text-lg font-semibold text-ink">Ничего не нашлось</p>
          <p className="mt-2 text-[14px] text-mut">Попробуй другое слово — например «запрос» или «справочник».</p>
        </div>
      )}

      <div className="mt-10">
        {groups.map(([letter, items], gi) => (
          <section key={letter} className="mb-10">
            <Reveal delay={gi * 30}>
              <div className="mb-4 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-coal font-display text-xl font-bold text-brand">
                  {letter}
                </span>
                <span className="h-[2px] flex-1 bg-line" />
                <span className="font-mono text-[11.5px] text-mut">{items.length} терм.</span>
              </div>
            </Reveal>
            <div className="grid gap-3 md:grid-cols-2">
              {items.map((t, i) => (
                <Reveal key={t.term} delay={i * 40}>
                  <article className="group h-full rounded-lg border-2 border-line bg-cream p-5 transition-all hover:-translate-y-0.5 hover:border-brand-deep hover:shadow-[4px_4px_0_#ffc924]">
                    <h2 className="flex items-start justify-between gap-3 font-display text-[14.5px] font-semibold tracking-tight text-ink">
                      {t.term}
                      <span className="mt-1 h-2 w-2 shrink-0 rotate-45 bg-brand opacity-0 transition-opacity group-hover:opacity-100" />
                    </h2>
                    <p className="mt-2.5 text-[13.5px] leading-[1.7] text-ink-soft">
                      <Inline t={t.def} />
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
