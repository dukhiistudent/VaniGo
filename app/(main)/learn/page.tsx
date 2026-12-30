import Link from "next/link";

import { companions } from "@/components/characters/cast";
import { Character } from "@/components/characters/character";
import { Guide, PathNode } from "@/components/path";
import { Scene } from "@/components/scene";
import { QuestList, StatRow } from "@/components/stats";
import { getDone, getStats } from "@/db/queries";
import { lessonsIn, nextLesson, sections } from "@/lib/course";
import { unitFinished } from "@/lib/lesson/access";

const swing = [0, -56, -78, -38, 26, 48];

export default async function LearnPage() {
  const [done, stats] = await Promise.all([getDone(), getStats()]);
  const now = nextLesson(done);
  return (
    <div className="columns">
      <main>
        <h1 className="sr-only">Your journey</h1>
        {sections.map((s) => (
          <section key={s.id} className="kanda" data-field={s.id} aria-labelledby={`kanda-${s.id}`}>
            <div className="kanda-title"><h2 id={`kanda-${s.id}`}>{s.title}</h2><p>{s.name}, level {s.level}</p></div>
            <div className="kanda-head"><Scene id={s.id} className="kanda-scene" /><div className="kanda-cast">{companions[s.id].slice(0, 3).map((c) => <Character key={c} id={c} />)}</div></div>
            {s.units.map((u, i) => {
              const finished = unitFinished(u.n, done);
              const open = lessonsIn(u.n).some((l) => done.has(l.id) || l.id === now?.id);
              const friend = companions[s.id][(i + 3) % companions[s.id].length];
              return (
                <div key={u.id} className="unit" id={u.id}>
                  <div className="unit-card"><h3>{u.title}</h3><p><span lang="sa">{u.sa}</span>. {u.description}</p><Guide unit={u} /></div>
                  <ol className="path">
                    {lessonsIn(u.n).map((l, k) => <PathNode key={l.id} lesson={l} state={done.has(l.id) ? "done" : l.id === now?.id ? "now" : "locked"} x={swing[k] * (i % 2 ? -1 : 1)} first={!done.size && k === 0} />)}
                  </ol>
                  <Character id={friend} className={`path-friend ${i % 2 ? "on-left" : "on-right"}`} />
                  {finished && <div className="unit-end"><Link href={`/lesson/legendary-u${u.n}`} prefetch={false} className="btn btn-gold">Go for legendary</Link></div>}
                  {!open && <div className="unit-end"><Link href={`/lesson/jump-u${u.n}`} prefetch={false} className="btn btn-plain">Jump here</Link></div>}
                </div>
              );
            })}
          </section>
        ))}
      </main>
      <aside className="aside"><div className="stats"><StatRow stats={stats} /></div><section className="quests"><h2>Today’s quests</h2><QuestList today={stats.today} limit={3} /></section></aside>
    </div>
  );
}
