import { InfinityIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { courses } from "@/db/schema";
type UserProgressProps = { activeCourse: typeof courses.$inferSelect; hearts: number; points: number; hasActiveSubscription: boolean };
export const UserProgress = ({ activeCourse, hearts, points, hasActiveSubscription }: UserProgressProps) => (
  <div className="vanigo-user-progress">
    <Link href="/courses" prefetch className="vanigo-progress-stat"><small>Course</small><strong><Image src={activeCourse.imageSrc} alt={activeCourse.title} width={24} height={24} className="rounded-md" /><span className="truncate">{activeCourse.title}</span></strong></Link>
    <Link href="/shop" prefetch className="vanigo-progress-stat"><small>Wisdom earned</small><strong><Image src="/points.svg" height={20} width={20} alt="" />{points} XP</strong></Link>
    <Link href="/shop" prefetch className="vanigo-progress-stat"><small>Hearts</small><strong><Image src="/heart.svg" height={19} width={19} alt="" />{hasActiveSubscription ? <InfinityIcon className="h-4 w-4" /> : hearts}</strong></Link>
  </div>
);
