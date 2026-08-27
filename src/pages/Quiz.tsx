import { useEffect, useMemo, useState } from "react";
import { MODULES, moduleDoneCount } from "../data/course";
import { useProgress } from "../state/progress";
import { Icon } from "../components/icons";
import { Ring } from "../components/Ring";
import { cn } from "../utils/cn";

interface QuizPageProps {
  id: string;
  navigate: (to: string) => void;
}

export function QuizPage({ id, navigate }: QuizPageProps) {
  const { state, saveQuiz } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [shakes, setShakes] = useState<Record<string, boolean>>({});

  const module = useMemo(() => MODULES.find((m) => m.id === id), [id]);

  useEffect(() => {
    setAnswers({});
    setFinished(false);
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!module) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <p className="font-display text-xl font-semibold">Модуль не найден</p>
        <button
          onClick={() => navigate("")}
          className="mt-6 rounded-lg bg-coal px-5 py-2.5 text-sm font-semibold text-paper"
        >
          ← Вернуться к программе
        </button>
      </div>
    );
  }

  const questions = module.quiz;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;
  const score = questions.reduce((s, q, i) => (answers[i] === q.ok ? s + 1 : s), 0);
  const pct = Math.round((score / questions.length) * 100);
  const passed = pct >= 70;
  const best = state.quiz[module.id];
  const lessonsDone = moduleDoneCount(module, state.done);

  const pick = (qi: number, oi: number) => {
    if (answers[qi] !== undefined) return;
    setAnswers((a) => ({ ...a, [qi]: oi }));
    if (oi !== questions[qi].ok) {
      const key = `${qi}-${oi}`;
      setShakes((s) => ({ ...s, [key]: true }));
      setTimeout(() => setShakes((s) => ({ ...s, [key]: false })), 500);
    }
  };

  const finish = () => {
    setFinished(true);
    saveQuiz(module.id, score, questions.length);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  const nextModule = MODULES[MODULES.findIndex((m) => m.id === module.id) + 1];

  return (
    <div className="mx-auto max-w-[820px] px-5 pb-20 pt-8 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate("")}
          className="group flex items-center gap-2 text-[13px] font-semibold text-mut transition-colors hover:text-ink"
        >
          <Icon name="arrow-left" className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          К программе
        </button>
        {best && (
          <p className="flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 font-mono text-[11.5px] font-bold text-[#8a6d00]">
            <Icon name="award" className="h-3.5 w-3.5" />
            Лучший результат: {best.score}/{best.total}
          </p>
        )}
      </div>

      <div className="mt-8 rounded-xl bg-coal px-6 py-7 text-paper md:px-9">
        <p className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
          <Icon name="award" className="h-4 w-4" />
          Тест · Модуль {module.num}
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.4rem,3.4vw,2.1rem)] font-bold tracking-tight">
          {module.title}
        </h1>
        <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#a8acb6]">
          {questions.length} вопросов · зачёт от 70% · ошибаться можно: к каждому ответу есть
          объяснение. Пройденные уроки модуля: {lessonsDone}/{module.lessons.length}.
        </p>
        <div className="mt-5 flex items-center gap-3">
          <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-coal-3">
            <div
              className="bar-fill h-full rounded-full bg-brand"
              style={{ width: `${(answeredCount / questions.length) * 100}%` }}
            />
          </div>
          <span className="font-mono text-[12px] text-[#8b90a0]">
            {answeredCount}/{questions.length}
          </span>
        </div>
      </div>

      {/* вопросы */}
      <div className="mt-8 flex flex-col gap-6">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          return (
            <div key={qi} className="rounded-xl border-2 border-line bg-cream p-6 md:p-7">
              <p className="flex items-baseline gap-3">
                <span className="font-display text-[22px] font-bold text-brand-deep/50">
                  {String(qi + 1).padStart(2, "0")}
                </span>
                <span className="text-[15.5px] font-semibold leading-snug text-ink">{q.q}</span>
              </p>

              <div className="mt-4 flex flex-col gap-2">
                {q.opts.map((opt, oi) => {
                  const isChosen = chosen === oi;
                  const isCorrect = q.ok === oi;
                  const revealed = chosen !== undefined;
                  return (
                    <button
                      key={oi}
                      onClick={() => pick(qi, oi)}
                      disabled={revealed}
                      className={cn(
                        "flex items-center gap-3 rounded-lg border-2 px-4 py-3 text-left text-[14px] transition-all",
                        !revealed &&
                          "border-line bg-paper hover:-translate-y-px hover:border-ink hover:shadow-[3px_3px_0_#e2e0d6]",
                        revealed && isCorrect && "border-leaf bg-leaf-soft text-ink",
                        revealed && isChosen && !isCorrect && "border-ember bg-ember-soft",
                        revealed && !isChosen && !isCorrect && "border-line bg-paper opacity-55",
                        shakes[`${qi}-${oi}`] && "shake"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 font-mono text-[11px] font-bold",
                          !revealed && "border-line text-mut",
                          revealed && isCorrect && "border-leaf bg-leaf text-paper",
                          revealed && isChosen && !isCorrect && "border-ember bg-ember text-paper",
                          revealed && !isChosen && !isCorrect && "border-line text-mut"
                        )}
                      >
                        {revealed && isCorrect ? (
                          <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3.5} />
                        ) : revealed && isChosen && !isCorrect ? (
                          <Icon name="x" className="h-3.5 w-3.5" strokeWidth={3} />
                        ) : (
                          String.fromCharCode(65 + oi)
                        )}
                      </span>
                      <span className={cn(revealed && isChosen && !isCorrect && "text-ember")}>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {chosen !== undefined && (
                <div
                  className={cn(
                    "slide-down mt-4 flex gap-3 rounded-lg border-l-4 px-4 py-3.5",
                    chosen === q.ok ? "border-leaf bg-leaf-soft/70" : "border-ember bg-ember-soft/70"
                  )}
                >
                  <Icon
                    name="bulb"
                    className={cn("mt-0.5 h-[18px] w-[18px] shrink-0", chosen === q.ok ? "text-leaf" : "text-ember")}
                  />
                  <p className="text-[13.5px] leading-relaxed text-ink-soft">
                    <b className={cn("font-semibold", chosen === q.ok ? "text-leaf" : "text-ember")}>
                      {chosen === q.ok ? "Верно. " : "Не совсем. "}
                    </b>
                    {q.why}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* итоги */}
      {finished ? (
        <div
          className={cn(
            "pop mt-10 flex flex-col items-center gap-6 rounded-xl border-2 px-6 py-10 text-center md:flex-row md:text-left",
            passed ? "border-leaf/50 bg-leaf-soft" : "border-ember/50 bg-ember-soft"
          )}
        >
          <Ring
            value={pct}
            size={120}
            stroke={10}
            barClassName={passed ? "stroke-leaf" : "stroke-ember"}
          >
            <span className="font-display text-[26px] font-bold text-ink">{pct}%</span>
            <span className="text-[10.5px] font-semibold uppercase tracking-wider text-mut">
              {score} из {questions.length}
            </span>
          </Ring>
          <div className="flex-1">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              {passed ? "Зачёт! Так держать" : "Пока не зачёт — и это нормально"}
            </h2>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-ink-soft">
              {passed
                ? "Материал модуля усвоен. Можно двигаться дальше — следующий модуль уже ждёт."
                : "Перечитай уроки модуля — особенно те, где ошибся, — и попробуй ещё раз. Здесь можно пересдавать сколько угодно."}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
              <button
                onClick={() => {
                  setAnswers({});
                  setFinished(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-2 rounded-lg border-2 border-ink bg-cream px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-brand-soft"
              >
                <Icon name="rotate" className="h-4 w-4" />
                Пройти ещё раз
              </button>
              {passed && nextModule && (
                <button
                  onClick={() => navigate(`lesson/${nextModule.lessons[0].id}`)}
                  className="flex items-center gap-2 rounded-lg bg-coal px-5 py-2.5 text-[13px] font-semibold text-paper shadow-[3px_3px_0_#ffc924] transition-all hover:-translate-y-0.5"
                >
                  Модуль {nextModule.num}: {nextModule.title}
                  <Icon name="arrow-right" className="h-4 w-4 text-brand" />
                </button>
              )}
              {passed && !nextModule && (
                <button
                  onClick={() => navigate("")}
                  className="flex items-center gap-2 rounded-lg bg-coal px-5 py-2.5 text-[13px] font-semibold text-paper shadow-[3px_3px_0_#ffc924]"
                >
                  <Icon name="cap" className="h-4 w-4 text-brand" />
                  Курс пройден — на дашборд
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            onClick={finish}
            disabled={!allAnswered}
            className={cn(
              "flex items-center gap-3 rounded-xl px-8 py-4 font-display text-[14.5px] font-bold transition-all",
              allAnswered
                ? "bg-brand text-coal shadow-[5px_5px_0_#16171c] hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16171c] active:translate-y-0 active:shadow-[2px_2px_0_#16171c]"
                : "cursor-not-allowed bg-line text-mut"
            )}
          >
            <Icon name="chart" className="h-5 w-5" />
            {allAnswered ? "Показать результат" : `Ответь на все вопросы (${answeredCount}/${questions.length})`}
          </button>
          {!allAnswered && (
            <p className="text-[12.5px] text-mut">Ответ засчитывается сразу — выбирай внимательно.</p>
          )}
        </div>
      )}
    </div>
  );
}
