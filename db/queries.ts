import { cache } from "react";

import { auth, currentUser } from "@clerk/nextjs/server";
import { and, desc, eq, gt, gte, lte, notLike, sql } from "drizzle-orm";

import { addDays, getToday } from "@/lib/day";
import { getGuestId, GUEST } from "@/lib/guest";

import db from "./drizzle";
import { mergeGuest } from "./merge-guest";
import { dailyActivity, learners, lessonProgress, wordStats } from "./schema";

const findLearner = (id: string) => db.query.learners.findFirst({ where: eq(learners.userId, id) });

/**
 * The person using the app: an account, or a guest. Accounts get a row on their
 * first visit. Guests only get one when they finish a lesson, so people who
 * just look around leave nothing behind.
 */
export const getLearner = cache(async (): Promise<typeof learners.$inferSelect & { guest: boolean }> => {
  const { userId } = await auth();
  const guestId = await getGuestId();
  if (!userId) {
    const found = guestId ? await findLearner(guestId) : undefined;
    return { ...(found ?? { userId: guestId ?? "", name: "Guest", imageSrc: "/mascot.svg", xp: 0, streak: 0, longestStreak: 0, lastDay: null, createdAt: new Date() }), guest: true };
  }

  let account = await findLearner(userId);
  if (!account) {
    const user = await currentUser();
    [account] = await db
      .insert(learners)
      .values({ userId, name: user?.firstName || "Learner", imageSrc: user?.imageUrl || "/mascot.svg" })
      .onConflictDoUpdate({ target: learners.userId, set: { name: user?.firstName || "Learner" } })
      .returning();
  }
  if (guestId && (await mergeGuest(guestId, userId))) account = (await findLearner(userId)) ?? account;
  return { ...account, guest: false };
});

export const getProgress = cache(async () => {
  const learner = await getLearner();
  return db.query.lessonProgress.findMany({ where: eq(lessonProgress.userId, learner.userId) });
});

export const getDone = cache(async (): Promise<Set<string>> => new Set((await getProgress()).map((p) => p.lessonId)));

/** Everything the header and quests show about today. */
export const getStats = cache(async () => {
  const learner = await getLearner();
  const today = await getToday();
  const activity = await db.query.dailyActivity.findFirst({
    where: and(eq(dailyActivity.userId, learner.userId), eq(dailyActivity.day, today)),
  });
  const alive = learner.lastDay === today || learner.lastDay === addDays(today, -1);
  return {
    guest: learner.guest,
    xp: learner.xp,
    streak: alive ? learner.streak : 0,
    longestStreak: learner.longestStreak,
    doneToday: learner.lastDay === today,
    today: { xp: activity?.xp ?? 0, lessons: activity?.lessons ?? 0, perfect: activity?.perfect ?? 0, stories: activity?.stories ?? 0 },
  };
});
export type Stats = Awaited<ReturnType<typeof getStats>>;

/** Words the learner gets wrong most, hardest first. */
export const getWeakWords = cache(async (): Promise<string[]> => {
  const learner = await getLearner();
  const rows = await db
    .select({ word: wordStats.word })
    .from(wordStats)
    .where(and(eq(wordStats.userId, learner.userId), gt(wordStats.wrong, 0)))
    .orderBy(desc(sql`${wordStats.wrong}::float / (${wordStats.correct} + ${wordStats.wrong})`), wordStats.seenAt)
    .limit(20);
  return rows.map((r) => r.word);
});

/** XP earned over the last seven days, top 30 accounts. Guests are left out. */
export const getLeaderboard = cache(async () => {
  const learner = await getLearner();
  const today = await getToday();
  const total = sql<number>`sum(${dailyActivity.xp})::int`;
  const rows = await db
    .select({ userId: learners.userId, name: learners.name, imageSrc: learners.imageSrc, xp: total })
    .from(dailyActivity)
    .innerJoin(learners, eq(learners.userId, dailyActivity.userId))
    .where(and(notLike(learners.userId, `${GUEST}%`), gte(dailyActivity.day, addDays(today, -6)), lte(dailyActivity.day, addDays(today, 1))))
    .groupBy(learners.userId)
    .orderBy(desc(total))
    .limit(30);
  return rows.map(({ userId, ...row }) => ({ ...row, isYou: userId === learner.userId }));
});
