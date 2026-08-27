export type Block =
  | { t: "p"; x: string }
  | { t: "h"; x: string }
  | { t: "list"; x: string[] }
  | { t: "tip"; x: string; title?: string }
  | { t: "warn"; x: string }
  | { t: "code"; x: string; title?: string }
  | { t: "biz"; x: string }
  | { t: "table"; head: string[]; rows: string[][] };

export interface Task {
  scenario: string;
  goal: string;
  solution: Block[];
}

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  practice: boolean;
  intro: string;
  blocks: Block[];
  task?: Task;
}

export interface QuizQ {
  q: string;
  opts: string[];
  ok: number;
  why: string;
}

export interface CourseModule {
  id: string;
  num: string;
  title: string;
  tag: string;
  desc: string;
  goal: string;
  lessons: Lesson[];
  quiz: QuizQ[];
}
