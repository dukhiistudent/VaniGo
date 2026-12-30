import { auth } from "@clerk/nextjs/server";
import { getCourses, getUserProgress } from "@/db/queries";
import { List } from "./list";
const CoursesPage = async () => {
  await auth.protect();
  const coursesData = getCourses();
  const userProgressData = getUserProgress();
  const [courses, userProgress] = await Promise.all([coursesData, userProgressData]);
  return (
    <div className="vanigo-content-page">
      <p className="vanigo-kanda-eyebrow">Choose your path</p>
      <h1 className="vanigo-page-title mt-2">Your Sanskrit journey</h1>
      <p className="vanigo-page-subtitle">Choose a course and follow the story at your own pace. Each lesson brings a new word, character, or moment into focus.</p>
      <List courses={courses} activeCourseId={userProgress?.activeCourseId} />
    </div>
  );
};
export default CoursesPage;
