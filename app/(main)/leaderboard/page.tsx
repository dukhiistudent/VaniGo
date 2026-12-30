import Link from "next/link";

import { Character } from "@/components/characters/character";
import { getLeaderboard } from "@/db/queries";

export default async function LeaderboardPage() {
  const rows = await getLeaderboard();
  return (
    <main className="page">
      <h1>Leaders</h1>
      <p className="lead">Most XP earned in the last seven days.</p>
      {rows.length === 0 ? <div className="empty"><Character id="sugriva" /><p>Nobody has earned XP this week. Finish a lesson to take first place.</p><Link href="/lesson" prefetch={false} className="btn btn-leaf">Start a lesson</Link></div> : (
        <ol className="board">{rows.map((r, i) => (
          // Profile pictures come from the sign-in provider.
          // eslint-disable-next-line @next/next/no-img-element
          <li key={i} className={r.isYou ? "you" : undefined}><span className="rank">{i + 1}</span><img src={r.imageSrc} alt="" /><span className="name">{r.name}{r.isYou && " (you)"}</span><span>{r.xp} XP</span></li>
        ))}</ol>
      )}
    </main>
  );
}
