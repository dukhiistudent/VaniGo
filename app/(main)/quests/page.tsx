import { Character } from "@/components/characters/character";
import { QuestList } from "@/components/stats";
import { getStats } from "@/db/queries";

export default async function QuestsPage() {
  const stats = await getStats();
  return (
    <main className="page">
      <h1>Today’s quests</h1>
      <p className="lead">Four small goals, fresh every day.</p>
      <QuestList today={stats.today} />
      <h2 className="section-title">Your streak</h2>
      <div className="practice" style={{ "--c": "#ffd98a" } as React.CSSProperties}><Character id="jatayu" mood={stats.doneToday ? "happy" : "idle"} /><div><h2>{stats.streak === 1 ? "1 day" : `${stats.streak} days`}</h2><p>{stats.doneToday ? "You’ve learned today. Come back tomorrow to keep it going." : "Finish one lesson today to keep it going."} Your longest is {stats.longestStreak}.</p></div></div>
    </main>
  );
}
