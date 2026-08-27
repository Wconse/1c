import { useMemo } from "react";
import { ALL_LESSONS, MODULES, TOTAL_MINUTES, firstIncompleteLesson, moduleDoneCount, findLesson } from "../data/course";
import { useProgress } from "../state/progress";
import { TypingCode } from "../components/TypingCode";
import { Icon, type IconName } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { SectionKicker } from "../components/Blocks";
import { cn } from "../utils/cn";

const HERO_CODE = `Процедура ОбработкаПроведения(Отказ, Режим)
    Движения.ОстаткиТоваров.Записывать = Истина;
    Для Каждого Стр Из Товары Цикл
        Движение = Движения.ОстаткиТоваров.Добавить();
        Движение.Период      = Дата;
        Движение.ВидДвижения = ВидДвиженияНакопления.Расход;
        Движение.Количество  = Стр.Количество;
    КонецЦикла;
КонецПроцедуры`;

export function Home({ navigate }: { navigate: (to: string) => void }) {
  const { state } = useProgress();

  const totalLessons = ALL_LESSONS.length;
  const doneCount = Object.keys(state.done).length;

  const next = useMemo(() => {
    if (state.last && !state.done[state.last] && findLesson(state.last)) {
      return findLesson(state.last)!;
    }
    return firstIncompleteLesson(state.done);
  }, [state.last, state.done]);

  const quizScores = Object.values(state.quiz);
  const quizAvg =
    quizScores.length > 0
      ? Math.round(
          (quizScores.reduce((s, q) => s + q.score / q.total, 0) / quizScores.length) * 100
        )
      : null;

  const currentModule = next.module;

  return (
    <div>
      {/* ======================= ГЕРОЙ ======================= */}
      <section className="bg-dots relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border-[22px] border-brand/25" />
        <div className="pointer-events-none absolute right-[-90px] top-40 hidden h-56 w-56 rotate-12 rounded-2xl bg-brand/15 lg:block" />

        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 md:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:pt-16">
          <div>
            <Reveal>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3 py-1.5 text-[11.5px] font-semibold text-ink-soft">
                  <span className="h-2 w-2 rounded-[2px] bg-brand-deep" />
                  Персональная программа обучения
                </span>
                <span className="text-[11.5px] font-medium text-mut">
                  офлайн · прогресс в этом браузере
                </span>
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[clamp(1.9rem,5.2vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-ink">
                1С:Предприятие
                <span className="mt-2 block">
                  с нуля —{" "}
                  <span className="relative inline-block">
                    до джуна
                    <svg
                      viewBox="0 0 220 14"
                      className="absolute -bottom-2 left-0 w-full"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 10 C 40 2, 90 3, 130 7 S 200 12, 217 6"
                        fill="none"
                        stroke="#ffc924"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-[16.5px] leading-[1.75] text-ink-soft">
                Курс, после которого берут на работу: платформа и встроенный язык, документы
                и регистры, запросы и отчёты на СКД — и <strong className="font-semibold text-ink">бизнес-задачи в каждом уроке</strong>:
                цены, долги клиентов, себестоимость, зарплата, проводки.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => navigate(`lesson/${next.lesson.id}`)}
                  className="group flex items-center gap-3 rounded-lg bg-coal px-6 py-3.5 text-[14px] font-semibold text-paper shadow-[4px_4px_0_#ffc924] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#ffc924] active:translate-y-0 active:shadow-[2px_2px_0_#ffc924]"
                >
                  <Icon name="play" className="h-4 w-4 text-brand" />
                  {doneCount === 0 ? "Начать курс" : "Продолжить"}
                  <span className="max-w-[220px] truncate text-[#a8acb6] transition-colors group-hover:text-brand">
                    · {next.lesson.title}
                  </span>
                  <Icon name="arrow-right" className="h-4 w-4 text-brand transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() =>
                    document.getElementById("program")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="rounded-lg border-2 border-line bg-cream px-5 py-3 text-[14px] font-semibold text-ink transition-colors hover:border-ink"
                >
                  Программа курса
                </button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-mut">
                <div className="flex items-center gap-2">
                  <Icon name="layers" className="h-4 w-4 text-brand-deep" />
                  <span>
                    <b className="font-display text-[15px] text-ink">{MODULES.length}</b> модулей
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="book" className="h-4 w-4 text-brand-deep" />
                  <span>
                    <b className="font-display text-[15px] text-ink">{totalLessons}</b> уроков
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="clock" className="h-4 w-4 text-brand-deep" />
                  <span>
                    <b className="font-display text-[15px] text-ink">~{Math.round(TOTAL_MINUTES / 60)} ч</b> материала
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="flask" className="h-4 w-4 text-brand-deep" />
                  <span>
                    <b className="font-display text-[15px] text-ink">50%</b> — практика
                  </span>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* окно кода */}
          <Reveal delay={200} className="relative">
            <div className="diag-stripes absolute -right-3 -top-3 hidden h-full w-full rounded-xl md:block" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-xl bg-code shadow-[0_30px_70px_-30px_rgba(22,23,28,0.55)] ring-1 ring-white/10">
              <div className="flex items-center justify-between border-b border-white/10 bg-coal-2 px-4 py-2.5">
                <span className="flex items-center gap-2">
                  <span className="flex gap-1.5">
                    <i className="h-2.5 w-2.5 rounded-[2px] bg-ember" />
                    <i className="h-2.5 w-2.5 rounded-[2px] bg-brand" />
                    <i className="h-2.5 w-2.5 rounded-[2px] bg-leaf" />
                  </span>
                  <span className="font-mono text-[11px] text-[#8b90a0]">
                    РеализацияТоваров · Модуль объекта
                  </span>
                </span>
                <span className="hidden rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#6fc7b4] sm:block">
                  язык — русский
                </span>
              </div>
              <TypingCode code={HERO_CODE} />
              <div className="flex flex-wrap gap-2 border-t border-white/10 bg-coal-2 px-4 py-3">
                {["проведение", "регистры", "запросы", "СКД", "расширения"].map((chip, i) => (
                  <span
                    key={chip}
                    className={cn(
                      "floaty rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#a8acb6]",
                    )}
                    style={{ animationDelay: `${i * 0.7}s` }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================= ЛЕНТА СТАТИСТИКИ ======================= */}
      <section className="border-b border-white/10 bg-coal text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-4 px-5 py-6 md:px-8">
          {[
            {
              icon: "flag" as IconName,
              label: "Пройдено",
              value: `${doneCount} из ${totalLessons}`,
            },
            {
              icon: "target" as IconName,
              label: "Текущий модуль",
              value: `${currentModule.num} · ${currentModule.title}`,
            },
            {
              icon: "award" as IconName,
              label: "Тесты",
              value: quizAvg === null ? "ещё не сдавал" : `средний балл ${quizAvg}%`,
            },
            {
              icon: "briefcase" as IconName,
              label: "Бизнес-задач в курсе",
              value: `${ALL_LESSONS.filter((l) => l.task).length}`,
            },
          ].map((s, i) => (
            <div key={s.label} className="flex items-center gap-3">
              {i > 0 && <span className="hidden h-8 w-[3px] -skew-x-12 bg-brand md:block" />}
              <Icon name={s.icon} className="h-5 w-5 text-brand" />
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#6d7280]">{s.label}</p>
                <p className="max-w-[240px] truncate font-display text-[13.5px] font-semibold">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================= ПРОГРАММА ======================= */}
      <section id="program" className="scroll-mt-20 border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 lg:py-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionKicker>Программа</SectionKicker>
                <h2 className="mt-4 max-w-2xl font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
                  7 модулей — от «что такое 1С» до собеседования
                </h2>
              </div>
              <p className="max-w-sm text-[14px] leading-relaxed text-mut">
                Каждый модуль заканчивается тестом с объяснениями. Для зачёта нужно набрать
                70% — как на реальном 1С:Профессионале, только добрее.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            {MODULES.map((m, mi) => {
              const done = moduleDoneCount(m, state.done);
              const mPct = Math.round((done / m.lessons.length) * 100);
              const mins = m.lessons.reduce((s, l) => s + l.minutes, 0);
              const target =
                done < m.lessons.length
                  ? m.lessons.find((l) => !state.done[l.id])!
                  : null;
              return (
                <Reveal key={m.id} delay={mi * 40}>
                  <button
                    onClick={() =>
                      navigate(target ? `lesson/${target.id}` : `quiz/${m.id}`)
                    }
                    className="group grid w-full grid-cols-[52px_1fr] items-center gap-x-4 gap-y-2 border-t border-line py-6 text-left transition-colors last:border-b hover:bg-cream md:grid-cols-[84px_1fr_auto] md:gap-x-8 md:px-4"
                  >
                    <span className="font-display text-[26px] font-bold leading-none text-line transition-colors group-hover:text-brand-deep md:text-[34px]">
                      {m.num}
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-display text-[16px] font-semibold tracking-tight text-ink md:text-[18px]">
                          {m.title}
                        </span>
                        <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#8a6d00]">
                          {m.tag}
                        </span>
                      </span>
                      <span className="mt-1.5 block max-w-2xl text-[13.5px] leading-relaxed text-mut">
                        {m.desc}
                      </span>
                      <span className="mt-3 flex items-center gap-3">
                        <span className="h-[5px] w-full max-w-[260px] overflow-hidden rounded-full bg-line">
                          <span
                            className="bar-fill block h-full rounded-full bg-brand-deep"
                            style={{ width: `${mPct}%` }}
                          />
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-mut">
                          {done}/{m.lessons.length} уроков · {mins} мин
                        </span>
                      </span>
                    </span>
                    <span className="col-start-2 flex items-center gap-2 md:col-start-3">
                      <span
                        className={cn(
                          "hidden text-[11.5px] font-semibold md:block",
                          mPct === 100 ? "text-leaf" : "text-mut"
                        )}
                      >
                        {mPct === 100 ? "модуль пройден" : target ? "следующий урок" : "тест"}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-line text-ink transition-all group-hover:border-brand group-hover:bg-brand group-hover:shadow-[3px_3px_0_#16171c]">
                        <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================= МЕТОД ======================= */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-24">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <Reveal>
              <SectionKicker>Как устроено обучение</SectionKicker>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
                Половина курса — руки на клавиатуре
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-ink-soft">
                Теории ровно столько, сколько спросят заказчик и собеседующий. Всё остальное
                время ты решаешь задачи, которые каждый день попадают в ТЗ 1С-разработчика.
              </p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-lg bg-coal px-5 py-4 text-paper">
                <span className="font-display text-3xl font-bold text-brand">50%</span>
                <span className="text-[12.5px] leading-snug text-[#a8acb6]">
                  учебного времени —<br /> практика и бизнес-кейсы
                </span>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col">
            {[
              {
                n: "01",
                icon: "book" as IconName,
                title: "Короткая теория — по делу",
                text: "Каждый урок — 25–40 минут: объяснение механизма, живой код на встроенном языке и типичные ошибки новичков. Без воды и пересказа документации.",
              },
              {
                n: "02",
                icon: "briefcase" as IconName,
                title: "Бизнес-задача в каждом уроке",
                text: "«Ромашка» просит скидку по пятницам, финдиректор — отчёт по долгам, HR — расчёт зарплаты. Сценарий → задача → решение с кодом, которое можно открыть и разобрать.",
              },
              {
                n: "03",
                icon: "award" as IconName,
                title: "Тест после модуля",
                text: "5–6 вопросов с объяснением каждого ответа. 70% — зачёт, как на реальном 1С:Профессионале. Лучший результат сохраняется в прогрессе.",
              },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="group flex gap-6 border-t border-line py-8 transition-colors last:border-b hover:bg-paper/70 md:gap-10 md:px-6">
                  <span className="font-display text-[34px] font-bold leading-none text-brand-deep/35 transition-colors group-hover:text-brand-deep md:text-[44px]">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2.5 font-display text-[15.5px] font-semibold tracking-tight text-ink">
                      <Icon name={s.icon} className="h-[18px] w-[18px] text-ink" />
                      {s.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-[14.5px] leading-[1.75] text-ink-soft">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= СПРАВОЧНЫЕ РАЗДЕЛЫ ======================= */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <Reveal>
            <SectionKicker>Всегда под рукой</SectionKicker>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Справочники курса
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <button
                onClick={() => navigate("functions")}
                className="group flex h-full w-full flex-col justify-between overflow-hidden rounded-xl bg-coal p-7 text-left text-paper transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(22,23,28,0.6)]"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-coal">
                    <Icon name="terminal" className="h-5 w-5" />
                  </span>
                  <Icon
                    name="arrow-right"
                    className="h-5 w-5 text-[#6d7280] transition-all group-hover:translate-x-1 group-hover:text-brand"
                  />
                </div>
                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6fc7b4]">
                    functions.1c
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                    Шпаргалка по функциям
                  </h3>
                  <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-[#a8acb6]">
                    Строки, даты, числа, коллекции и конструкция запроса — всё одним экраном.
                    Держи открытой на втором мониторе, пока пишешь код.
                  </p>
                </div>
              </button>
            </Reveal>
            <Reveal delay={90}>
              <button
                onClick={() => navigate("glossary")}
                className="group flex h-full w-full flex-col justify-between rounded-xl border-2 border-line bg-cream p-7 text-left transition-all hover:-translate-y-1 hover:border-brand-deep hover:shadow-[6px_6px_0_#ffc924]"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-ink bg-brand-soft text-ink">
                    <Icon name="book" className="h-5 w-5" />
                  </span>
                  <Icon
                    name="arrow-right"
                    className="h-5 w-5 text-mut transition-all group-hover:translate-x-1 group-hover:text-ink"
                  />
                </div>
                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-deep">
                    словарь.термины
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">
                    Словарь 1С-ника
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-mut">
                    30+ терминов — от «информационной базы» до «субконто» — с определениями,
                    которые не стыдно произнести на собеседовании.
                  </p>
                </div>
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ======================= ПОДВАЛ ======================= */}
      <footer className="bg-coal text-[#8b90a0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand font-display text-[12px] font-bold text-coal">
              1С
            </span>
            <div>
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-paper">
                1С:Старт
              </p>
              <p className="text-[11.5px]">личный курс · с нуля до джуна</p>
            </div>
          </div>
          <p className="max-w-md text-[11.5px] leading-relaxed">
            Материалы опираются на официальную документацию и практику платформы
            1С:Предприятие 8.3 (1c.ru, its.1c.ru). Учебную версию платформы скачивай только
            с официального портала.
          </p>
        </div>
        <div className="stripes-live h-2" aria-hidden="true" />
      </footer>
    </div>
  );
}
