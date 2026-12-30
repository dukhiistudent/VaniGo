"use server";

import { auth } from "@clerk/nextjs/server";
import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import db from "@/db/drizzle";
import { getDone, getLearner } from "@/db/queries";
import { dailyActivity, learners, lessonProgress, wordStats } from "@/db/schema";
import { path, units } from "@/lib/course";
import { addDays, getToday } from "@/lib/day";
import { endGuest, startGuest } from "@/lib/guest";
import { letterGroups } from "@/lib/letters";
import { baseXp } from "@/lib/lesson/generate";
import { isOpen } from "@/lib/lesson/access";

type Result = { lessonId: string; total: number; mistakes: number; right: string[]; wrong: string[]; matches?: number };

const dictionary = new Set(units.flatMap((u) => u.words.map((w) => w.sa)));
const letterIds = new Set(letterGroups.map((g) => g.id));
const cleanWords = (list: unknown) => [...new Set(Array.isArray(list) ? list.filter((w): w is string => typeof w === "string" && dictionary.has(w)) : [])].slice(0, 60);
const count = (n: unknown, max: number) => Math.min(max, Math.max(0, Math.floor(Number(n) || 0)));

export const finishLesson = async (result: Result) => {
  const id = String(result.lessonId);
  const done = await getDone();
  if (!isOpen(id, done)) throw new Error("This lesson is still locked.");

  const { userId: accountId } = await auth();
  const learner = await getLearner();
  const userId = accountId ?? (await startGuest());
  if (accountId) await endGuest();
  else await db.insert(learners).values({ userId, name: "Guest" }).onConflictDoNothing();
  const today = await getToday();
  const total = count(result.total, 60);
  const mistakes = count(result.mistakes, 200);
  const perfect = mistakes === 0 && total > 0 && id !== "practice-rush";
  const accuracy = total ? Math.max(0, Math.round((100 * total) / (total + mistakes))) : 100;
  const base = id === "practice-rush" ? count(Math.floor(count(result.matches, 200) / 2), 25) : baseXp(id);
  const bonus = perfect && !id.startsWith("legendary-") ? 5 : 0;
  const xp = base + bonus;
  const isStory = /-l5$/.test(id) || id.startsWith("radio-");

  const streak = learner.lastDay === today ? learner.streak : learner.lastDay === addDays(today, -1) ? learner.streak + 1 : 1;

  const track = path.some((l) => l.id === id) || letterIds.has(id) || id.startsWith("legendary-");
  const jump = id.match(/^jump-u(\d+)$/);
  const completed = track ? [id] : jump ? path.filter((l) => l.unit < Number(jump[1]) && !done.has(l.id)).map((l) => l.id) : [];

  const wrong = cleanWords(result.wrong);
  const right = cleanWords(result.right).filter((w) => !wrong.includes(w));
  const seen = [...wrong.map((word) => ({ userId, word, wrong: 1, correct: 0 })), ...right.map((word) => ({ userId, word, wrong: 0, correct: 1 }))];

  await db.batch([
    db.update(learners).set({ xp: sql`${learners.xp} + ${xp}`, streak, longestStreak: sql`greatest(${learners.longestStreak}, ${streak})`, lastDay: today }).where(eq(learners.userId, userId)),
    db.insert(dailyActivity)
      .values({ userId, day: today, xp, lessons: 1, perfect: perfect ? 1 : 0, stories: isStory ? 1 : 0 })
      .onConflictDoUpdate({
        target: [dailyActivity.userId, dailyActivity.day],
        set: { xp: sql`${dailyActivity.xp} + excluded.xp`, lessons: sql`${dailyActivity.lessons} + 1`, perfect: sql`${dailyActivity.perfect} + excluded.perfect`, stories: sql`${dailyActivity.stories} + excluded.stories` },
      }),
    ...(completed.length
      ? [db.insert(lessonProgress)
          .values(completed.map((lessonId) => ({ userId, lessonId, bestAccuracy: accuracy, legendary: id.startsWith("legendary-") })))
          .onConflictDoUpdate({
            target: [lessonProgress.userId, lessonProgress.lessonId],
            set: { completions: sql`${lessonProgress.completions} + 1`, bestAccuracy: sql`greatest(${lessonProgress.bestAccuracy}, excluded.best_accuracy)`, updatedAt: sql`now()` },
          })]
      : []),
    ...(seen.length
      ? [db.insert(wordStats).values(seen).onConflictDoUpdate({
          target: [wordStats.userId, wordStats.word],
          set: { correct: sql`${wordStats.correct} + excluded.correct`, wrong: sql`greatest(0, ${wordStats.wrong} + excluded.wrong - excluded.correct)`, seenAt: sql`now()` },
        })]
      : []),
  ]);

  for (const page of ["/learn", "/letters", "/practice", "/quests", "/leaderboard"]) revalidatePath(page);
  return { xp, bonus, accuracy, streak, newDay: learner.lastDay !== today, guest: !accountId };
};
