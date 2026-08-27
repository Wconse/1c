import { CHEATSHEET, REMEMBER } from "../data/cheatsheet";
import { Icon } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { Inline, SectionKicker } from "../components/Blocks";

export function CheatsheetPage({ navigate }: { navigate: (to: string) => void }) {
  return (
    <div className="mx-auto max-w-[980px] px-5 pb-20 pt-8 md:px-8">
      <button
        onClick={() => navigate("")}
        className="group flex items-center gap-2 text-[13px] font-semibold text-mut transition-colors hover:text-ink"
      >
        <Icon name="arrow-left" className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        К программе
      </button>

      <div className="mt-8">
        <SectionKicker>Справочник</SectionKicker>
        <h1 className="mt-3 font-display text-[clamp(1.5rem,3.6vw,2.3rem)] font-bold tracking-tight text-ink">
          Шпаргалка по функциям
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          Всё, что спрашивают встроенный язык и язык запросов чаще всего, — одним экраном.
          Сигнатуры соответствуют официальной документации платформы 1С:Предприятие 8.3.
        </p>
      </div>

      {/* навигация по разделам */}
      <nav className="mt-8 flex flex-wrap gap-2">
        {CHEATSHEET.map((s) => (
          <button
            key={s.id}
            onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full border-2 border-line bg-cream px-4 py-1.5 font-mono text-[12px] font-semibold text-ink-soft transition-all hover:border-ink hover:bg-brand-soft hover:text-ink"
          >
            {s.title}
          </button>
        ))}
      </nav>

      <div className="mt-10 flex flex-col gap-12">
        {CHEATSHEET.map((section, si) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <Reveal delay={si * 30}>
              <h2 className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight text-ink md:text-xl">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-coal font-mono text-[12px] font-bold text-brand">
                  {String(si + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <div className="mt-4 overflow-x-auto rounded-lg border border-line bg-cream shadow-sm">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="bg-coal text-brand">
                      {section.head.map((h, i) => (
                        <th
                          key={i}
                          className="px-4 py-2.5 font-display text-[10.5px] font-semibold uppercase tracking-[0.12em]"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.rows.map((row, ri) => (
                      <tr
                        key={ri}
                        className="border-t border-line transition-colors odd:bg-paper/60 hover:bg-brand-soft/50"
                      >
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className="px-4 py-2.5 align-top text-[13.5px] leading-[1.6] text-ink-soft"
                          >
                            <Inline t={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </section>
        ))}

        {/* не забудь */}
        <section className="scroll-mt-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-xl bg-coal px-6 py-8 text-paper md:px-9">
              <div className="absolute -right-8 -top-8 h-32 w-32 rotate-12 rounded-xl bg-dots-dark" aria-hidden="true" />
              <h2 className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight md:text-xl">
                <Icon name="alert" className="h-5 w-5 text-brand" />
                10 вещей, которые нельзя забывать
              </h2>
              <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
                {REMEMBER.map((r, i) => (
                  <li key={i} className="flex gap-3 text-[14px] leading-[1.65] text-[#d8d5cc]">
                    <span className="mt-[3px] font-mono text-[11px] font-bold text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <Inline t={r} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
