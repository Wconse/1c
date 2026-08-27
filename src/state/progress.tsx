import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "1c-start-progress-v1";

export interface QuizResult {
  score: number;
  total: number;
  ts: string;
}

export interface ProgressState {
  done: Record<string, string>; // lessonId -> ISO-дата завершения
  quiz: Record<string, QuizResult>; // moduleId -> лучший результат
  last: string | null; // последний открытый урок
  startedAt: string;
}

const emptyState = (): ProgressState => ({
  done: {},
  quiz: {},
  last: null,
  startedAt: new Date().toISOString(),
});

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    return {
      done: parsed.done ?? {},
      quiz: parsed.quiz ?? {},
      last: parsed.last ?? null,
      startedAt: parsed.startedAt ?? new Date().toISOString(),
    };
  } catch {
    return emptyState();
  }
}

interface ProgressApi {
  state: ProgressState;
  isDone: (lessonId: string) => boolean;
  markLesson: (lessonId: string) => void;
  unmarkLesson: (lessonId: string) => void;
  setLast: (lessonId: string) => void;
  saveQuiz: (moduleId: string, score: number, total: number) => void;
  resetAll: () => void;
  exportProgress: () => void;
  importProgress: (file: File) => Promise<boolean>;
}

const Ctx = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* локальное хранилище недоступно — работаем в памяти */
    }
  }, [state]);

  const isDone = useCallback((id: string) => Boolean(state.done[id]), [state.done]);

  const markLesson = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      done: { ...s.done, [id]: new Date().toISOString() },
      last: id,
    }));
  }, []);

  const unmarkLesson = useCallback((id: string) => {
    setState((s) => {
      const done = { ...s.done };
      delete done[id];
      return { ...s, done };
    });
  }, []);

  const setLast = useCallback((id: string) => {
    setState((s) => (s.last === id ? s : { ...s, last: id }));
  }, []);

  const saveQuiz = useCallback((moduleId: string, score: number, total: number) => {
    setState((s) => {
      const prev = s.quiz[moduleId];
      if (prev && prev.score >= score) return s;
      return {
        ...s,
        quiz: { ...s.quiz, [moduleId]: { score, total, ts: new Date().toISOString() } },
      };
    });
  }, []);

  const resetAll = useCallback(() => {
    setState(emptyState());
  }, []);

  const exportProgress = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "1c-start-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importProgress = useCallback(async (file: File): Promise<boolean> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (typeof parsed !== "object" || parsed === null) return false;
      setState({
        done: parsed.done ?? {},
        quiz: parsed.quiz ?? {},
        last: parsed.last ?? null,
        startedAt: parsed.startedAt ?? new Date().toISOString(),
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const api = useMemo(
    () => ({
      state,
      isDone,
      markLesson,
      unmarkLesson,
      setLast,
      saveQuiz,
      resetAll,
      exportProgress,
      importProgress,
    }),
    [state, isDone, markLesson, unmarkLesson, setLast, saveQuiz, resetAll, exportProgress, importProgress]
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useProgress(): ProgressApi {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useProgress вне ProgressProvider");
  return ctx;
}
