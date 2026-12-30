import { redirect } from "next/navigation";

import { getDone } from "@/db/queries";
import { nextLesson } from "@/lib/course";

/** /lesson always opens the next lesson on the path. */
export default async function NextLessonPage() {
  const lesson = nextLesson(await getDone());
  redirect(lesson ? `/lesson/${lesson.id}` : "/practice");
}
