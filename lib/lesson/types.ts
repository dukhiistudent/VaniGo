import type { StoryLine, StoryQuestion } from "@/lib/course";

export type Option = { text: string; sa?: boolean; icon?: string; say?: string; sub?: string };

type Base = {
  id: string;
  /** Sanskrit dictionary words this exercise practises. */
  words: string[];
  isNew?: boolean;
};

export type Exercise = Base &
  (
    | { type: "tip"; title: string; body: string[] }
    | { type: "picture"; en: string; options: Option[]; answer: number }
    | {
        type: "choose";
        ask: string;
        /** What the learner sees or hears. */
        sa?: string;
        en?: string;
        listen?: boolean;
        options: Option[];
        answer: number;
        reveal?: string;
      }
    | {
        type: "build";
        mode: "toEn" | "toSa" | "listen";
        sa: string;
        en: string;
        tiles: string[];
        accept: string[][];
        anyOrder?: boolean;
      }
    | { type: "type"; mode: "toEn" | "listen"; sa: string; en: string; accept: string[] }
    | { type: "pairs"; pairs: { sa: string; en: string }[]; audio?: boolean }
    | { type: "blank"; before: string; after: string; options: string[]; answer: number; en: string }
    | { type: "chat"; who: string; sa: string; en: string; options: string[]; answer: number; replyEn: string }
    | { type: "judge"; sa: string; en: string; answer: boolean; right: string }
    | { type: "trace"; letter: string; tip: string }
    | { type: "syllable"; target: string; base: string; signs: string[]; answer: string }
  );

export type LessonPlan = {
  id: string;
  title: string;
  mode: "lesson" | "story" | "radio" | "rush";
  /** Legendary and jump-ahead tests end after this many mistakes. */
  maxMistakes?: number;
  hints: boolean;
  exercises: Exercise[];
  story?: { title: string; lines: StoryLine[]; questions: StoryQuestion[] };
  rush?: { sa: string; en: string }[];
};
