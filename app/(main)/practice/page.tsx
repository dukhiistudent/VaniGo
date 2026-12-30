import Link from "next/link";

import { Character } from "@/components/characters/character";
import { getDone, getWeakWords } from "@/db/queries";
import { startedUnits, units } from "@/lib/course";
import { hasVoice } from "@/lib/lesson/generate";

export default async function PracticePage() {
  const [done, weak] = await Promise.all([getDone(), getWeakWords()]);
  const started = startedUnits(done);
  const canListen = started.flatMap((u) => u.sentences).filter((s) => hasVoice(s.sa)).length >= 5;
  const radio = units.filter((u) => done.has(`u${u.n}-l5`) && u.story.lines.every((l) => hasVoice(l.sa)));
  const card = (who: string, colour: string, title: string, text: string, href: string) => (
    <div key={href} className="practice" style={{ "--c": colour } as React.CSSProperties}><Character id={who} /><div><h2>{title}</h2><p>{text}</p></div><Link href={href} prefetch={false} className="btn btn-indigo">Play</Link></div>
  );
  const stories = units.filter((u) => done.has(`u${u.n}-l5`));
  return (
    <main className="page">
      <h1>Practice</h1>
      <p className="lead">Go over what you’ve learned. Every round earns XP and keeps your streak going.</p>
      <div className="practice-list">
        {card("guru", "#ffd98a", "Word practice", weak.length ? `Starts with ${weak.length === 1 ? "the word" : `the ${weak.length} words`} you find hardest.` : "A quick mix of words from your units.", "/lesson/practice-words")}
        {card("hanuman", "#ffc6a3", "Match rush", "Match as many words as you can in 60 seconds.", "/lesson/practice-rush")}
        {canListen && card("sita", "#ffc9d8", "Listening practice", "Hear real sentences and work out what they say.", "/lesson/practice-listening")}
        {radio.map((u) => card("jambavan", "#cfe6f6", `Radio: ${u.story.title}`, "Listen to the story without reading it.", `/lesson/radio-u${u.n}`))}
      </div>
      {stories.length > 0 && <><h2 className="section-title">Read a story again</h2><div className="practice-list">{stories.map((u) => card(u.story.lines.find((l) => l.who !== "n")?.who ?? "rama", "#d9efd3", u.story.title, u.title, `/lesson/u${u.n}-l5`))}</div></>}
    </main>
  );
}
