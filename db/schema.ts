import {
  boolean,
  date,
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/**
 * The course itself lives in content/course. The database only stores what
 * each learner has done. Every table name starts with "vg_" (see drizzle.config).
 */

export const learners = pgTable("vg_learners", {
  userId: text("user_id").primaryKey(),
  name: text("name").notNull().default("Learner"),
  imageSrc: text("image_src").notNull().default("/mascot.svg"),
  xp: integer("xp").notNull().default(0),
  streak: integer("streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastDay: date("last_day", { mode: "string" }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const lessonProgress = pgTable(
  "vg_lesson_progress",
  {
    userId: text("user_id")
      .notNull()
      .references(() => learners.userId, { onDelete: "cascade" }),
    lessonId: text("lesson_id").notNull(),
    completions: integer("completions").notNull().default(1),
    bestAccuracy: integer("best_accuracy").notNull().default(0),
    legendary: boolean("legendary").notNull().default(false),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.lessonId] })]
);

export const dailyActivity = pgTable(
  "vg_daily_activity",
  {
    userId: text("user_id")
      .notNull()
      .references(() => learners.userId, { onDelete: "cascade" }),
    day: date("day", { mode: "string" }).notNull(),
    xp: integer("xp").notNull().default(0),
    lessons: integer("lessons").notNull().default(0),
    perfect: integer("perfect").notNull().default(0),
    stories: integer("stories").notNull().default(0),
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.day] }),
    index("vg_daily_activity_day").on(t.day),
  ]
);

export const wordStats = pgTable(
  "vg_word_stats",
  {
    userId: text("user_id")
      .notNull()
      .references(() => learners.userId, { onDelete: "cascade" }),
    word: text("word").notNull(),
    correct: integer("correct").notNull().default(0),
    wrong: integer("wrong").notNull().default(0),
    seenAt: timestamp("seen_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.word] })]
);
