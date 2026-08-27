import { useCallback, useEffect, useState } from "react";
import { ProgressProvider } from "./state/progress";
import { SidebarContent, type Route } from "./components/Sidebar";
import { Icon } from "./components/icons";
import { Home } from "./pages/Home";
import { LessonPage } from "./pages/Lesson";
import { QuizPage } from "./pages/Quiz";
import { GlossaryPage } from "./pages/Glossary";
import { CheatsheetPage } from "./pages/Cheatsheet";
import { cn } from "./utils/cn";

function parseHash(): Route {
  const h = window.location.hash.replace(/^#\/?/, "");
  const [a, b] = h.split("/");
  if (a === "lesson" && b) return { name: "lesson", id: b };
  if (a === "quiz" && b) return { name: "quiz", id: b };
  if (a === "glossary") return { name: "glossary" };
  if (a === "functions") return { name: "functions" };
  return { name: "home" };
}

function Shell() {
  const [route, setRoute] = useState<Route>(parseHash);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = "#/" + to.replace(/^\/+/, "");
    if (window.location.hash === target) {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.location.hash = target;
    }
    setDrawer(false);
  }, []);

  const routeKey =
    route.name === "lesson"
      ? `lesson-${route.id}`
      : route.name === "quiz"
        ? `quiz-${route.id}`
        : route.name;

  return (
    <div className="min-h-screen">
      {/* сайдбар (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[300px] lg:block">
        <SidebarContent route={route} navigate={navigate} />
      </aside>

      {/* мобильная шапка */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-coal px-4 py-3 text-paper lg:hidden">
        <button onClick={() => navigate("")} className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand font-display text-[11px] font-bold text-coal">
            1С
          </span>
          <span className="font-display text-[13px] font-bold uppercase tracking-[0.14em]">
            Старт
          </span>
        </button>
        <button
          onClick={() => setDrawer(true)}
          className="rounded-md p-2 text-[#a8acb6] transition-colors hover:bg-white/5 hover:text-paper"
          aria-label="Открыть меню"
        >
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </header>

      {/* мобильный drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          drawer ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!drawer}
      >
        <div
          className={cn(
            "absolute inset-0 bg-coal/70 transition-opacity duration-300",
            drawer ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setDrawer(false)}
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 w-[300px] max-w-[86vw] shadow-2xl transition-transform duration-300 ease-out",
            drawer ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <SidebarContent route={route} navigate={navigate} onClose={() => setDrawer(false)} />
        </div>
      </div>

      {/* контент */}
      <main className="lg:pl-[300px]">
        <div key={routeKey} className="page-in">
          {route.name === "home" && <Home navigate={navigate} />}
          {route.name === "lesson" && <LessonPage id={route.id} navigate={navigate} />}
          {route.name === "quiz" && <QuizPage id={route.id} navigate={navigate} />}
          {route.name === "glossary" && <GlossaryPage navigate={navigate} />}
          {route.name === "functions" && <CheatsheetPage navigate={navigate} />}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <Shell />
    </ProgressProvider>
  );
}
