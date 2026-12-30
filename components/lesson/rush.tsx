"use client";

import { useEffect, useRef, useState } from "react";

import { hasClip, say, sfx } from "@/lib/audio";
import type { LessonPlan } from "@/lib/lesson/types";
import { toIast } from "@/lib/sanskrit";
import { cn } from "@/lib/utils";

import { Character } from "@/components/characters/character";
import { Result } from "./result";
import { useRoman } from "./text";

const SECONDS = 60;
const ROWS = 5;

/** Match as many pairs as you can before the time runs out. */
export const Rush = ({ plan, who, back, chrome, onProgress }: { plan: LessonPlan; who: string; back: string; chrome: React.ReactNode; onProgress: (p: number) => void }) => {
  const deck = plan.rush!;
  const roman = useRoman();
  const nextCard = useRef(ROWS);
  const [left, setLeft] = useState<number[]>(() => Array.from({ length: ROWS }, (_, i) => i));
  const [right, setRight] = useState<number[]>(() => [2, 4, 1, 0, 3]);
  const [a, setA] = useState<number | null>(null);
  const [b, setB] = useState<number | null>(null);
  const [flash, setFlash] = useState<{ a: number; b: number; ok: boolean } | null>(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(SECONDS);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setTime((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [playing]);
  useEffect(() => { onProgress(time / SECONDS); }, [onProgress, time]);

  const card = (n: number) => deck[n % deck.length];
  const settle = (x: number | null, y: number | null) => {
    if (x === null || y === null) return;
    const ok = card(left[x]).sa === card(right[y]).sa;
    setA(null); setB(null); setFlash({ a: x, b: y, ok });
    if (!ok) { sfx("wrong"); window.setTimeout(() => setFlash(null), 350); return; }
    const s = score + 1; setScore(s); sfx(s % 10 === 0 ? "combo" : "match");
    window.setTimeout(() => {
      // Never show the same word twice at once.
      const showing = new Set(left.filter((_, i) => i !== x).map((n) => card(n).sa));
      while (showing.has(card(nextCard.current).sa)) nextCard.current += 1;
      const n = nextCard.current++;
      setLeft((l) => l.map((v, i) => (i === x ? n : v)));
      setRight((l) => l.map((v, i) => (i === y ? n : v)));
      setFlash(null);
    }, 260);
  };

  if (!playing)
    return (
      <main className="result">
        <Character id={who} mood="talk" className="result-figure" />
        <h1>Match rush</h1>
        <p className="result-note">Match as many words as you can in {SECONDS} seconds.</p>
        <div className="result-actions"><button type="button" className="btn btn-leaf" onClick={() => { sfx("start"); setPlaying(true); }}>Start</button></div>
      </main>
    );
  if (time === 0) return <Result who={who} back={back} again={`/lesson/${plan.id}`} title={score ? "Time’s up!" : "No pairs this time"} result={{ lessonId: plan.id, total: score, mistakes: 0, right: [], wrong: [], matches: score }} />;
  const state = (side: "a" | "b", i: number, picked: number | null) => cn("option pair", picked === i && "picked", flash?.[side] === i && (flash.ok ? "correct" : "missed"));
  return (
    <>
      {chrome}
      <main className="stage"><div className="stage-inner">
        <div className="rush-head"><span role="timer">{time} seconds</span><strong>{score} matched</strong></div>
        <div className="pairs">
          <div>{left.map((n, i) => <button key={i} type="button" disabled={!!flash} className={state("a", i, a)} onClick={() => { const t = card(n).sa; if (hasClip(t)) void say(t); setA(i); settle(i, b); }}><span className="option-body"><span lang="sa" className="option-sa">{card(n).sa}</span>{roman && <span className="option-sub">{toIast(card(n).sa)}</span>}</span></button>)}</div>
          <div>{right.map((n, i) => <button key={i} type="button" disabled={!!flash} className={state("b", i, b)} onClick={() => { setB(i); settle(a, i); }}><span className="option-en">{card(n).en}</span></button>)}</div>
        </div>
      </div></main>
    </>
  );
};
