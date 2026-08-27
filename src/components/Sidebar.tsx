import { useMemo, useRef, useState } from "react";
import { MODULES, moduleDoneCount } from "../data/course";
import { useProgress } from "../state/progress";
import { Icon } from "./icons";
import { cn } from "../utils/cn";

export type Route =
  | { name: "home" }
  | { name: "lesson"; id: string }
  | { name: "quiz"; id: string }
  | { name: "glossary" }
  | { name: "functions" };

interface SidebarProps {
  route: Route;
  navigate: (to: string) => void;
  onClose?: () => void;
}

export function SidebarContent({ route, navigate, onClose }: SidebarProps) {
  const { state, resetAll, exportProgress, importProgress } = useProgress();
  const [open, setOpen] = useState<Record<string, boolean>>(() => ({ m1: true }));
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const confirmTimer = useRef<number | null>(null);

  const totalLessons = useMemo(() => MODULES.reduce((s, m) => s + m.lessons.length, 0), []);
  const doneCount = Object.keys(state.done).length;
  const pct = totalLessons ? Math.round((doneCount / totalLessons) * 100) : 0;

  const activeModule =
    route.name === "lesson"
      ? MODULES.find((m) => m.lessons.some((l) => l.id === route.id))?.id
      : route.name === "quiz"
        ? route.id
        : undefined;

  const go = (to: string) => {
    navigate(to);
    onClose?.();
  };

  const onReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      confirmTimer.current = window.setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    if (confirmTimer.current) clearTimeout(confirmTimer.current);
    setConfirmReset(false);
    resetAll();
  };

  return (
    <div className="flex h-full flex-col bg-coal text-paper">
      {/* бренд */}
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
        <button onClick={() => go("")} className="flex items-center gap-3 text-left">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand font-display text-sm font-bold text-coal shadow-[3px_3px_0_rgba(217,67,46,0.9)]">
            1С
          </span>
          <span>
            <span className="block font-display text-sm font-bold uppercase tracking-[0.14em] text-paper">
              Старт
            </span>
            <span className="block text-[11px] text-[#8b90a0]">курс разработчика · с нуля</span>
          </span>
        </button>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto rounded-md p-2 text-[#8b90a0] transition-colors hover:bg-white/5 hover:text-paper"
            aria-label="Закрыть меню"
          >
            <Icon name="x" className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* навигация */}
      <nav className="flex flex-col gap-1 px-3 pt-4">
        {[
          { to: "", label: "Дашборд", icon: "home" as const, active: route.name === "home" },
          { to: "functions", label: "Шпаргалка", icon: "terminal" as const, active: route.name === "functions" },
          { to: "glossary", label: "Словарь", icon: "book" as const, active: route.name === "glossary" },
        ].map((n) => (
          <button
            key={n.to}
            onClick={() => go(n.to)}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-left text-[13.5px] font-medium transition-all",
              n.active
                ? "bg-coal-3 text-brand"
                : "text-[#b6bac4] hover:bg-coal-2 hover:text-paper"
            )}
          >
            <Icon name={n.icon} className="h-4 w-4 shrink-0" />
            {n.label}
          </button>
        ))}
      </nav>

      {/* программа */}
      <div className="mt-5 flex-1 overflow-y-auto px-3 pb-4">
        <p className="px-3 pb-2 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6d7280]">
          Программа · {doneCount}/{totalLessons}
        </p>
        <div className="mx-3 mb-4 h-1 overflow-hidden rounded-full bg-coal-3">
          <div className="bar-fill h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
        </div>

        <div className="flex flex-col gap-1">
          {MODULES.map((m) => {
            const done = moduleDoneCount(m, state.done);
            const complete = done === m.lessons.length;
            const isOpen = open[m.id] || activeModule === m.id;
            const quizRes = state.quiz[m.id];
            return (
              <div key={m.id} className="rounded-lg">
                <button
                  onClick={() => setOpen((o) => ({ ...o, [m.id]: !o[m.id] }))}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-left transition-colors",
                    isOpen ? "bg-coal-2" : "hover:bg-coal-2/60"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded font-display text-[10px] font-bold",
                      complete ? "bg-brand text-coal" : "bg-coal-3 text-brand"
                    )}
                  >
                    {complete ? <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /> : m.num}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-semibold text-paper">{m.title}</span>
                    <span className="block text-[10.5px] text-[#6d7280]">
                      {done}/{m.lessons.length} уроков
                      {quizRes ? ` · тест ${quizRes.score}/${quizRes.total}` : ""}
                    </span>
                  </span>
                  <Icon
                    name="chevron-down"
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#6d7280] transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="ml-[22px] flex flex-col border-l border-white/10 py-1 pl-3">
                      {m.lessons.map((l, i) => {
                        const isDone = Boolean(state.done[l.id]);
                        const active = route.name === "lesson" && route.id === l.id;
                        return (
                          <button
                            key={l.id}
                            onClick={() => go(`lesson/${l.id}`)}
                            className={cn(
                              "group flex items-center gap-2.5 rounded-md px-2 py-[7px] text-left transition-colors",
                              active ? "bg-brand/10 text-brand" : "text-[#a8acb6] hover:text-paper"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border transition-all",
                                isDone
                                  ? "border-brand bg-brand text-coal"
                                  : "border-[#4a4e5a] group-hover:border-brand"
                              )}
                            >
                              {isDone && <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.5} />}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-[12px] leading-snug">
                              <span className="text-[#6d7280]">{i + 1}.</span> {l.title}
                            </span>
                          </button>
                        );
                      })}
                      <button
                        onClick={() => go(`quiz/${m.id}`)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-md px-2 py-[7px] text-left transition-colors",
                          route.name === "quiz" && route.id === m.id
                            ? "bg-brand/10 text-brand"
                            : "text-[#a8acb6] hover:text-paper"
                        )}
                      >
                        <Icon name="award" className="h-[15px] w-[15px] shrink-0 text-brand-deep" />
                        <span className="flex-1 truncate text-[12px]">Тест модуля</span>
                        {quizRes && (
                          <span
                            className={cn(
                              "rounded px-1.5 py-0.5 font-mono text-[10px] font-bold",
                              quizRes.score / quizRes.total >= 0.7
                                ? "bg-leaf/20 text-[#8fd6ae]"
                                : "bg-ember/20 text-[#f0a090]"
                            )}
                          >
                            {quizRes.score}/{quizRes.total}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* подвал: прогресс и данные */}
      <div className="border-t border-white/10 px-5 py-4">
        <div className="mb-3 flex items-end justify-between">
          <span className="text-[11px] text-[#8b90a0]">Общий прогресс</span>
          <span className="font-display text-lg font-bold text-brand">{pct}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-coal-3">
          <div className="bar-fill h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={exportProgress}
            title="Сохранить прогресс в файл"
            className="flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1.5 text-[11px] text-[#a8acb6] transition-colors hover:border-brand/40 hover:text-brand"
          >
            <Icon name="download" className="h-3.5 w-3.5" />
            Экспорт
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            title="Загрузить прогресс из файла"
            className="flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1.5 text-[11px] text-[#a8acb6] transition-colors hover:border-brand/40 hover:text-brand"
          >
            <Icon name="upload" className="h-3.5 w-3.5" />
            Импорт
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) await importProgress(f);
              e.target.value = "";
            }}
          />
          <button
            onClick={onReset}
            title="Сбросить весь прогресс"
            className={cn(
              "ml-auto flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] transition-all",
              confirmReset
                ? "bg-ember text-paper"
                : "border border-white/10 text-[#a8acb6] hover:border-ember/50 hover:text-ember"
            )}
          >
            <Icon name="rotate" className="h-3.5 w-3.5" />
            {confirmReset ? "Точно сбросить?" : "Сброс"}
          </button>
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-[#5c6069]">
          Прогресс хранится локально в этом браузере. Экспортируй файл, чтобы не потерять.
        </p>
      </div>
    </div>
  );
}
