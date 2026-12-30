import dotenv from "dotenv";
import { and, eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "@/db/schema";
import { vanigoCourse } from "@/content/vanigo-curriculum";

dotenv.config({ path: ".env.local" });
dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined. Add it to .env.local.");
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql, { schema });

const main = async () => {
  console.log("Adding VaniGo Sanskrit curriculum (non-destructive seed).");

  let course = await db.query.courses.findFirst({
    where: eq(schema.courses.title, vanigoCourse.title),
  });

  if (!course) {
    const [createdCourse] = await db
      .insert(schema.courses)
      .values({
        title: vanigoCourse.title,
        imageSrc: vanigoCourse.imageSrc,
      })
      .returning();

    course = createdCourse;
    console.log(`Created course: ${course.title}`);
  }

  for (const unitSeed of vanigoCourse.units) {
    let unit = await db.query.units.findFirst({
      where: and(
        eq(schema.units.courseId, course.id),
        eq(schema.units.order, unitSeed.order)
      ),
    });

    if (unit && unit.title !== unitSeed.title) {
      throw new Error(
        `Unit order ${unitSeed.order} already exists with title "${unit.title}". No records were changed.`
      );
    }

    if (!unit) {
      const [createdUnit] = await db
        .insert(schema.units)
        .values({
          courseId: course.id,
          title: unitSeed.title,
          description: unitSeed.description,
          order: unitSeed.order,
        })
        .returning();

      unit = createdUnit;
      console.log(`Created unit: ${unit.title}`);
    }

    for (const lessonSeed of unitSeed.lessons) {
      let lesson = await db.query.lessons.findFirst({
        where: and(
          eq(schema.lessons.unitId, unit.id),
          eq(schema.lessons.order, lessonSeed.order)
        ),
      });

      if (lesson && lesson.title !== lessonSeed.title) {
        throw new Error(
          `Lesson order ${lessonSeed.order} in "${unit.title}" already exists with title "${lesson.title}". No records were changed.`
        );
      }

      if (!lesson) {
        const [createdLesson] = await db
          .insert(schema.lessons)
          .values({
            unitId: unit.id,
            title: lessonSeed.title,
            order: lessonSeed.order,
          })
          .returning();

        lesson = createdLesson;
        console.log(`Created lesson: ${lesson.title}`);
      }

      for (const challengeSeed of lessonSeed.challenges) {
        let challenge = await db.query.challenges.findFirst({
          where: and(
            eq(schema.challenges.lessonId, lesson.id),
            eq(schema.challenges.order, challengeSeed.order)
          ),
        });

        if (challenge) {
          if (
            challenge.type !== challengeSeed.type ||
            challenge.question !== challengeSeed.question
          ) {
            throw new Error(
              `Challenge order ${challengeSeed.order} in "${lesson.title}" differs from the VaniGo seed. No records were changed.`
            );
          }
        } else {
          const [createdChallenge] = await db
            .insert(schema.challenges)
            .values({
              lessonId: lesson.id,
              type: challengeSeed.type,
              question: challengeSeed.question,
              order: challengeSeed.order,
            })
            .returning();

          challenge = createdChallenge;
        }

        const existingOptions = await db.query.challengeOptions.findMany({
          where: eq(schema.challengeOptions.challengeId, challenge.id),
        });

        if (existingOptions.length === 0) {
          await db.insert(schema.challengeOptions).values(
            challengeSeed.options.map((option) => ({
              challengeId: challenge!.id,
              text: option.text,
              correct: option.correct,
            }))
          );
        } else if (existingOptions.length !== challengeSeed.options.length) {
          console.warn(
            `Skipped options for "${lesson.title}" challenge ${challengeSeed.order}: existing option count differs from the seed.`
          );
        }
      }
    }
  }

  console.log("VaniGo curriculum is ready. Existing user progress was not deleted.");
};

main().catch((error) => {
  console.error("VaniGo curriculum seed failed:", error);
  process.exitCode = 1;
});
