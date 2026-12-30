import data from "@/content/course.json";

export type Word = { sa: string; en: string; icon: string };
export type Sentence = { sa: string; en: string; alt: string[] };
export type Drill = {
  before: string;
  after: string;
  /** The first option is the right one. */
  options: string[];
  en: string;
};
export type Chat = {
  who: string;
  sa: string;
  en: string;
  reply: string;
  replyEn: string;
  wrong: string[];
};
export type StoryLine = { who: string; sa: string; en: string };
export type StoryQuestion = { after: number; q: string; options: string[] };
export type Unit = {
  n: number;
  id: string;
  sa: string;
  title: string;
  description: string;
  tip: { title: string; body: string[] };
  words: Word[];
  sentences: Sentence[];
  drills: Drill[];
  chats: Chat[];
  story: { title: string; lines: StoryLine[]; questions: StoryQuestion[] };
};
export type Section = {
  id: string;
  sa: string;
  name: string;
  title: string;
  level: string;
  units: Unit[];
};

export const sections = data.sections as Section[];
export const glosses = data.glosses as Record<string, string>;
export const units = sections.flatMap((s) => s.units);

export type LessonKind = "words" | "grammar" | "talk" | "story" | "review";
export type PathLesson = {
  id: string;
  unit: number;
  index: number;
  kind: LessonKind;
  title: string;
};

const KINDS: { kind: LessonKind; title: string }[] = [
  { kind: "words", title: "New words" },
  { kind: "words", title: "More words" },
  { kind: "grammar", title: "Grammar" },
  { kind: "talk", title: "Conversation" },
  { kind: "story", title: "Story" },
  { kind: "review", title: "Unit review" },
];
export const LESSONS_PER_UNIT = KINDS.length;

export const lessonsIn = (unit: number): PathLesson[] =>
  KINDS.map((k, i) => ({ ...k, id: `u${unit}-l${i + 1}`, unit, index: i + 1 }));

/** Every lesson on the main path, in order. */
export const path: PathLesson[] = units.flatMap((u) => lessonsIn(u.n));

export const getUnit = (n: number): Unit | undefined => units[n - 1];

export const nextLesson = (done: ReadonlySet<string>): PathLesson | undefined =>
  path.find((l) => !done.has(l.id));

/** Units the learner has started. Practice draws on these. */
export const startedUnits = (done: ReadonlySet<string>): Unit[] => {
  const started = units.filter((u) =>
    lessonsIn(u.n).some((l) => done.has(l.id))
  );
  return started.length ? started : [units[0]];
};
