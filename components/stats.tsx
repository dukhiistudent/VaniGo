import type { Stats } from "@/db/queries";
import { quests } from "@/lib/quests";
import { cn } from "@/lib/utils";

import { Flame, Gem } from "./scene";

export const StatRow = ({ stats }: { stats: Stats }) => (
  <>
    <div className={cn("stat", !stats.doneToday && "streak-off")}><Flame /><div><b>{stats.streak}</b><span>day streak</span></div></div>
    <div className="stat"><Gem /><div><b>{stats.xp}</b><span>total XP</span></div></div>
  </>
);
export const QuestList = ({ today, limit }: { today: Stats["today"]; limit?: number }) => (
  <div>{quests.slice(0, limit).map((q) => { const n = Math.min(q.goal, today[q.key]); return (
    <div key={q.title} className={cn("quest", n === q.goal && "done")}><div className="quest-top"><span>{q.title}</span><span>{n === q.goal ? "Done" : `${n} of ${q.goal}`}</span></div><div className="bar" aria-hidden><span style={{ width: `${(100 * n) / q.goal}%` }} /></div></div>
  ); })}</div>
);
