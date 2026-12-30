"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";

import { finishLesson } from "@/actions/finish-lesson";
import { Character } from "@/components/characters/character";
import { sfx } from "@/lib/audio";

type Props = { who: string; title: string; back: string; again?: string; result: Parameters<typeof finishLesson>[0] };

export const Result = ({ who, title, back, again, result }: Props) => {
  const [saved, setSaved] = useState<Awaited<ReturnType<typeof finishLesson>> | null>(null);
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  const save = () => {
    setFailed(false);
    finishLesson(result).then((r) => { setSaved(r); if (r.newDay) window.setTimeout(() => sfx("unlock"), 1600); }).catch(() => setFailed(true));
  };
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    sfx("finish");
    save();
    // Saving happens once, when the screen opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="result">
      <div className="result-stage"><Petals /><Character id={who} mood="happy" className="result-figure" /></div>
      <h1>{title}</h1>
      {failed ? (
        <div className="result-error" role="alert"><p>Your progress didn’t save. Check your connection, then try again.</p><button type="button" className="btn btn-gold" onClick={save}>Save again</button></div>
      ) : (
        <dl className="result-stats" aria-busy={!saved}>
          <div className="stat-xp"><dt>XP earned</dt><dd>{saved ? `+${saved.xp}` : "…"}</dd></div>
          {result.matches === undefined ? <div className="stat-acc"><dt>Accuracy</dt><dd>{saved ? `${saved.accuracy}%` : "…"}</dd></div> : <div className="stat-acc"><dt>Pairs matched</dt><dd>{result.matches}</dd></div>}
          <div className="stat-streak"><dt>Day streak</dt><dd>{saved ? saved.streak : "…"}</dd></div>
        </dl>
      )}
      {saved?.guest && saved.newDay && <p className="result-note">Your progress is saved in this browser. Make a free account from the map to keep it everywhere.</p>}
      {saved && saved.bonus > 0 && <p className="result-note">No mistakes. That’s {saved.bonus} bonus XP.</p>}
      <div className="result-actions">
        {again && <a href={again} className="btn btn-plain">Play again</a>}
        <Link href={back} className="btn btn-leaf" aria-disabled={!saved && !failed}>Continue</Link>
      </div>
    </main>
  );
};

/** Marigold petals falling, as they do in the old paintings when gods are pleased. */
const Petals = () => (
  <div className="petals" aria-hidden>
    {Array.from({ length: 22 }, (_, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 11) * 0.17}s`, animationDuration: `${2.4 + (i % 5) * 0.35}s`, background: ["#ffb81c", "#f0668c", "#f0801f", "#d93a2b"][i % 4] }} />)}
  </div>
);
