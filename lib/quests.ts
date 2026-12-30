import type { Stats } from "@/db/queries";

type Today = Stats["today"];
export const quests: { title: string; goal: number; key: keyof Today }[] = [
  { title: "Earn 30 XP", goal: 30, key: "xp" },
  { title: "Finish 3 lessons", goal: 3, key: "lessons" },
  { title: "Finish a lesson with no mistakes", goal: 1, key: "perfect" },
  { title: "Read a story", goal: 1, key: "stories" },
];
