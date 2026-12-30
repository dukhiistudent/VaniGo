import { sql } from "drizzle-orm";

import db from "./drizzle";

/**
 * Moves a guest's progress into an account. It is one statement, so if two
 * pages load at once the second finds nothing left to move.
 * Returns true when there was progress to move.
 */
export const mergeGuest = async (guestId: string, userId: string): Promise<boolean> => {
  const result = await db.execute(sql`
    with g as (
      delete from vg_learners where user_id = ${guestId} returning *
    ), learner as (
      update vg_learners u set
        xp = u.xp + g.xp,
        streak = case
          when g.last_day is null then u.streak
          when u.last_day is null then g.streak
          when g.last_day = u.last_day then greatest(u.streak, g.streak)
          when g.last_day > u.last_day then
            case when g.last_day - g.streak <= u.last_day then greatest(g.streak, u.streak + (g.last_day - u.last_day)) else g.streak end
          else case when u.last_day - u.streak <= g.last_day then greatest(u.streak, g.streak + (u.last_day - g.last_day)) else u.streak end
        end,
        longest_streak = greatest(u.longest_streak, g.longest_streak),
        last_day = greatest(u.last_day, g.last_day)
      from g where u.user_id = ${userId}
    ), lessons as (
      insert into vg_lesson_progress as t (user_id, lesson_id, completions, best_accuracy, legendary, updated_at)
      select ${userId}, p.lesson_id, p.completions, p.best_accuracy, p.legendary, p.updated_at
      from vg_lesson_progress p join g on g.user_id = p.user_id
      on conflict (user_id, lesson_id) do update set
        completions = t.completions + excluded.completions,
        best_accuracy = greatest(t.best_accuracy, excluded.best_accuracy),
        legendary = t.legendary or excluded.legendary
    ), days as (
      insert into vg_daily_activity as t (user_id, day, xp, lessons, perfect, stories)
      select ${userId}, a.day, a.xp, a.lessons, a.perfect, a.stories
      from vg_daily_activity a join g on g.user_id = a.user_id
      on conflict (user_id, day) do update set
        xp = t.xp + excluded.xp,
        lessons = t.lessons + excluded.lessons,
        perfect = t.perfect + excluded.perfect,
        stories = t.stories + excluded.stories
    ), seen as (
      insert into vg_word_stats as t (user_id, word, correct, wrong, seen_at)
      select ${userId}, w.word, w.correct, w.wrong, w.seen_at
      from vg_word_stats w join g on g.user_id = w.user_id
      on conflict (user_id, word) do update set
        correct = t.correct + excluded.correct,
        wrong = t.wrong + excluded.wrong,
        seen_at = greatest(t.seen_at, excluded.seen_at)
    )
    select user_id from g`);
  if (result.rows.length === 0) return false;
  // The joined streak can be longer than either one was.
  await db.execute(sql`update vg_learners set longest_streak = greatest(longest_streak, streak) where user_id = ${userId}`);
  return true;
};
