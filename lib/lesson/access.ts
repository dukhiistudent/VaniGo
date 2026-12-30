import { lessonsIn, nextLesson, path, units } from "@/lib/course";
import { letterGroups } from "@/lib/letters";

export const unitFinished = (n: number, done: ReadonlySet<string>) => lessonsIn(n).every((l) => done.has(l.id));

/** Lessons open in order. Finished ones stay open for practice. */
export const isOpen = (id: string, done: ReadonlySet<string>): boolean => {
  if (path.some((l) => l.id === id)) return done.has(id) || nextLesson(done)?.id === id;
  if (letterGroups.some((g) => g.id === id)) return true;
  if (/^practice-(words|listening|rush)$/.test(id)) return true;
  const m = id.match(/^(legendary|jump|radio)-u(\d+)$/);
  if (!m) return false;
  const n = Number(m[2]);
  if (!units[n - 1]) return false;
  if (m[1] === "legendary") return unitFinished(n, done);
  if (m[1] === "radio") return done.has(`u${n}-l5`);
  // Stays open after passing: saving reloads the page, and the result must stay on screen.
  return n > 1;
};
