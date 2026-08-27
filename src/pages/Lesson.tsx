import { useEffect, useMemo, useState } from "react";
import { findLesson, flatLessonAt, ALL_LESSONS } from "../data/course";
import { useProgress } from "../state/progress";
import { Blocks } from "../components/Blocks";
import { Icon } from "../components/icons";
import { cn } from "../utils/cn";

interface LessonPageProps {
  id: string;
  navigate: (to: string) => void;
}

export function LessonPage({ id, navigate }: LessonPageProps) {
  const { state, isDone, markLesson, unmarkLesson, setLast } = useProgress();
  const [showSolution, setShowSolution] = useState(false);

  const ref = useMemo(() => findLesson(id), [id]);

  useEffect(() => {
    if (ref) setLast(ref.lesson.id);
    setShowSolution(false);
    window.scrollTo({ top: 0 });
  }, [id, ref, setLast]);

  if (!ref) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <p className="font-display text-xl font-semibold">Урок не найден</p>
        <button
          onClick={() => navigate("")}
          className="mt-6 rounded-lg bg-coal px-5 py-2.5 text-sm font-semibold text-paper"
        >
          ← Вернуться к программе
        </button>
      </div>
    );
  }

  const { module, lesson, indexInModule, globalIndex } = ref;
  const prev = globalIndex > 0 ? flatLessonAt(globalIndex - 1) : null;
  const next = globalIndex < ALL_LESSONS.length - 1 ? flatLessonAt(globalIndex + 1) : null;
  const done = isDone(lesson.id);
  const isLastInModule = indexInModule === module.lessons.length - 1;
  const doneDate = state.done[lesson.id];

  return (
    <div className="mx-auto max-w-[820px] px-5 pb-16 pt-8 md:px-8">
      {/* навигационная шапка */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate("")}
          className="group flex items-center gap-2 text-[13px] font-semibold text-mut transition-colors hover:text-ink"
        >
          <Icon name="arrow-left" className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          К программе
        </button>
        <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mut">
          Урок {globalIndex + 1} / {ALL_LESSONS.length}
        </p>
      </div>

      {/* хлебные крошки модуля */}
      <button
        onClick={() => navigate(`quiz/${module.id}`)}
        className="mt-7 flex items-center gap-2.5 text-left"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-coal font-display text-[11px] font-bold text-brand">
          {module.num}
        </span>
        <span className="text-[13px] font-semibold text-ink-soft">
          {module.title}
          <span className="ml-2 text-mut">· {module.lessons.length} уроков и тест</span>
        </span>
      </button>

      <h1 className="mt-4 font-display text-[clamp(1.45rem,3.6vw,2.3rem)] font-bold leading-[1.15] tracking-tight text-ink">
        {lesson.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1 text-[12px] font-semibold text-ink-soft">
          <Icon name="clock" className="h-3.5 w-3.5 text-brand-deep" />
          {lesson.minutes} минут
        </span>
        <span
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold",
            lesson.practice ? "bg-brand text-coal" : "border border-line bg-cream text-ink-soft"
          )}
        >
          <Icon name={lesson.practice ? "flask" : "book"} className="h-3.5 w-3.5" />
          {lesson.practice ? "Практика" : "Теория"}
        </span>
        {done && (
          <span className="pop flex items-center gap-1.5 rounded-full bg-leaf-soft px-3 py-1 text-[12px] font-semibold text-leaf">
            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
            Пройден
          </span>
        )}
      </div>

      <p className="mt-6 border-l-[3px] border-brand pl-4 text-[17px] font-medium leading-[1.7] text-ink">
        {lesson.intro}
      </p>

      {/* теория */}
      <Blocks blocks={lesson.blocks} />

      {/* бизнес-задача */}
      {lesson.task && (
        <section className="relative mt-12 overflow-hidden rounded-xl bg-coal text-paper shadow-[0_30px_60px_-30px_rgba(22,23,28,0.55)]">
          <div className="stripes-live absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />
          <div className="px-6 py-7 md:px-9 md:py-9">
            <p className="flex items-center gap-2.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
              <Icon name="flask" className="h-4 w-4" />
              Практика · бизнес-задача
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1fr]">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6fc7b4]">
                  <Icon name="briefcase" className="h-3.5 w-3.5" />
                  Ситуация
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#d8d5cc]">{lesson.task.scenario}</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                  <Icon name="target" className="h-3.5 w-3.5" />
                  Задача
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#d8d5cc]">{lesson.task.goal}</p>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => setShowSolution((s) => !s)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-5 py-3 text-[13.5px] font-semibold transition-all",
                  showSolution
                    ? "bg-white/5 text-[#a8acb6]"
                    : "bg-brand text-coal shadow-[3px_3px_0_rgba(217,67,46,0.9)] hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(217,67,46,0.9)]"
                )}
              >
                <Icon
                  name="chevron-down"
                  className={cn("h-4 w-4 transition-transform duration-300", showSolution && "rotate-180")}
                />
                {showSolution ? "Скрыть решение" : "Сначала попробуй сам — потом смотри решение"}
              </button>

              <div
                className="grid transition-[grid-template-rows] duration-500 ease-out"
                style={{ gridTemplateRows: showSolution ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <div className="mt-5 rounded-lg bg-paper p-5 text-ink md:p-6">
                    <p className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-leaf">
                      <Icon name="bulb" className="h-4 w-4" />
                      Разбор решения
                    </p>
                    <Blocks blocks={lesson.task.solution} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* отметка о прохождении */}
      <div className="mt-10">
        {done ? (
          <div className="pop flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-leaf/40 bg-leaf-soft px-6 py-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-leaf text-paper">
                <Icon name="check" className="h-5 w-5" strokeWidth={3} />
              </span>
              <div>
                <p className="font-display text-[14.5px] font-semibold text-ink">Урок пройден — так держать!</p>
                <p className="text-[12.5px] text-ink-soft">
                  {doneDate
                    ? `Отмечено ${new Date(doneDate).toLocaleDateString("ru-RU", { day: "numeric", month: "long" })}`
                    : "Прогресс сохранён"}
                </p>
              </div>
            </div>
            <button
              onClick={() => unmarkLesson(lesson.id)}
              className="rounded-lg border border-leaf/40 px-4 py-2 text-[12.5px] font-semibold text-leaf transition-colors hover:bg-leaf/10"
            >
              Снять отметку
            </button>
          </div>
        ) : (
          <button
            onClick={() => markLesson(lesson.id)}
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-brand px-6 py-4 font-display text-[14.5px] font-bold text-coal shadow-[5px_5px_0_#16171c] transition-all hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16171c] active:translate-y-0 active:shadow-[2px_2px_0_#16171c]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-coal transition-colors group-hover:bg-coal">
              <Icon name="check" className="h-4 w-4 text-transparent transition-colors group-hover:text-brand" strokeWidth={3.5} />
            </span>
            Понятно — отметить урок пройденным
          </button>
        )}
      </div>

      {/* навигация между уроками */}
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {prev ? (
          <button
            onClick={() => navigate(`lesson/${prev.lesson.id}`)}
            className="group rounded-xl border-2 border-line bg-cream p-5 text-left transition-all hover:border-ink"
          >
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-mut">
              <Icon name="arrow-left" className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Назад
            </p>
            <p className="mt-2 truncate font-semibold text-ink">{prev.lesson.title}</p>
            <p className="text-[11.5px] text-mut">
              Модуль {prev.module.num} · урок {prev.indexInModule + 1}
            </p>
          </button>
        ) : (
          <span />
        )}

        {next ? (
          <button
            onClick={() => navigate(`lesson/${next.lesson.id}`)}
            className="group rounded-xl border-2 border-line bg-cream p-5 text-left transition-all hover:border-brand-deep hover:shadow-[5px_5px_0_#ffc924] md:text-right"
          >
            <p className="flex items-center justify-end gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-deep">
              {isLastInModule ? "Следующий модуль" : "Дальше"}
              <Icon name="arrow-right" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </p>
            <p className="mt-2 truncate font-semibold text-ink">{next.lesson.title}</p>
            <p className="text-[11.5px] text-mut">
              Модуль {next.module.num} · урок {next.indexInModule + 1}
            </p>
          </button>
        ) : isLastInModule ? (
          <button
            onClick={() => navigate(`quiz/${module.id}`)}
            className="group flex items-center justify-between rounded-xl bg-coal p-5 text-left text-paper transition-all hover:shadow-[5px_5px_0_#ffc924]"
          >
            <span>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">Финал модуля</p>
              <p className="mt-2 font-display text-[14.5px] font-semibold">Пройти тест модуля {module.num}</p>
            </span>
            <Icon name="award" className="h-8 w-8 text-brand transition-transform group-hover:scale-110" />
          </button>
        ) : null}
      </div>

      {/* баннер теста после последнего урока модуля */}
      {isLastInModule && (
        <div className="mt-6 flex items-center gap-4 rounded-xl border-2 border-dashed border-brand-deep/50 bg-brand-soft/60 px-6 py-4">
          <Icon name="flag" className="h-5 w-5 shrink-0 text-brand-deep" />
          <p className="text-[13.5px] leading-relaxed text-ink-soft">
            Это последний урок модуля «{module.title}». Дальше — тест из {module.quiz.length} вопросов:
            70% и выше считаются зачётом.
          </p>
        </div>
      )}
    </div>
  );
}
