import type { CourseModule, Lesson } from "./types";
import { m1 } from "./m1";
import { m2 } from "./m2";
import { m3 } from "./m3";
import { m4 } from "./m4";
import { m5 } from "./m5";
import { m6 } from "./m6";
import { m7 } from "./m7";

export const MODULES: CourseModule[] = [m1, m2, m3, m4, m5, m6, m7];

export const ALL_LESSONS: Lesson[] = MODULES.flatMap((m) => m.lessons);

export const TOTAL_MINUTES = ALL_LESSONS.reduce((s, l) => s + l.minutes, 0);

export interface LessonRef {
  module: CourseModule;
  lesson: Lesson;
  indexInModule: number;
  globalIndex: number;
}

export function findLesson(id: string): LessonRef | null {
  let g = 0;
  for (const module of MODULES) {
    for (let i = 0; i < module.lessons.length; i++) {
      if (module.lessons[i].id === id) {
        return { module, lesson: module.lessons[i], indexInModule: i, globalIndex: g };
      }
      g++;
    }
  }
  return null;
}

export function flatLessonAt(globalIndex: number): LessonRef | null {
  let g = 0;
  for (const module of MODULES) {
    for (let i = 0; i < module.lessons.length; i++) {
      if (g === globalIndex) {
        return { module, lesson: module.lessons[i], indexInModule: i, globalIndex: g };
      }
      g++;
    }
  }
  return null;
}

export function firstIncompleteLesson(done: Record<string, string>): LessonRef {
  for (const module of MODULES) {
    for (let i = 0; i < module.lessons.length; i++) {
      if (!done[module.lessons[i].id]) {
        return { module, lesson: module.lessons[i], indexInModule: i, globalIndex: 0 };
      }
    }
  }
  // всё пройдено — возвращаем последний урок
  const lastModule = MODULES[MODULES.length - 1];
  return {
    module: lastModule,
    lesson: lastModule.lessons[lastModule.lessons.length - 1],
    indexInModule: lastModule.lessons.length - 1,
    globalIndex: ALL_LESSONS.length - 1,
  };
}

export function moduleDoneCount(module: CourseModule, done: Record<string, string>): number {
  return module.lessons.filter((l) => done[l.id]).length;
}

export function formatHours(min: number): string {
  const h = Math.round(min / 60);
  return `~${h} ч`;
}
