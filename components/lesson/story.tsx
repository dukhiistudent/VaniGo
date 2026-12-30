"use client";

import { useEffect, useRef, useState } from "react";

import { Radio } from "lucide-react";

import { Character } from "@/components/characters/character";
import { characterName } from "@/components/characters/cast";
import { hasClip, say, sfx, stopSpeaking } from "@/lib/audio";
import type { LessonPlan } from "@/lib/lesson/types";
import { cn } from "@/lib/utils";

import { Result } from "./result";
import { SayButton, Sanskrit } from "./text";

type Step = { kind: "line"; i: number } | { kind: "question"; i: number };

export const Story = ({ plan, back, chrome, onProgress }: { plan: LessonPlan; back: string; chrome: React.ReactNode; onProgress: (p: number) => void }) => {
  const story = plan.story!;
  const radio = plan.mode === "radio";
  const [steps] = useState<Step[]>(() => story.lines.flatMap((_, i) => [{ kind: "line", i } as Step, ...story.questions.flatMap((q, qi) => (q.after === i ? [{ kind: "question", i: qi } as Step] : []))]));
  // Story options are written right-answer-first, so turn them by a fixed amount.
  const order = (qi: number) => [0, 1, 2].map((k) => (k + 1 + qi) % 3);
  const [at, setAt] = useState(0);
  const [english, setEnglish] = useState<number[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const [wrongPicks, setWrongPicks] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const step = steps[at];
  const line = step?.kind === "line" ? story.lines[step.i] : null;

  useEffect(() => { onProgress(at / steps.length); }, [at, onProgress, steps.length]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [at, chosen]);
  useEffect(() => {
    if (!line) return;
    let live = true;
    const talk = async () => {
      setSpeaking(true);
      if (hasClip(line.sa)) await say(line.sa);
      else await new Promise((r) => window.setTimeout(r, 1100));
      if (live) setSpeaking(false);
    };
    void talk();
    return () => { live = false; };
  }, [line]);

  const solved = step?.kind === "line" || chosen === 0;
  const next = () => { stopSpeaking(); setChosen(null); setWrongPicks([]); setAt((n) => n + 1); };
  const answer = (o: number) => {
    if (chosen === 0) return;
    if (o === 0) { sfx("correct"); setChosen(0); } else { sfx("wrong"); setMistakes((n) => n + 1); setWrongPicks((w) => [...w, o]); }
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Enter" && solved && step && !document.querySelector("dialog[open]") && !(e.target instanceof HTMLButtonElement)) next(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  if (!step) {
    const heroes = story.lines.map((l) => l.who).filter((w) => w !== "n");
    return <Result who={heroes.at(-1) ?? "rama"} back={back} title={radio ? "Story heard!" : "Story complete!"} result={{ lessonId: plan.id, total: story.questions.length, mistakes, right: [], wrong: [] }} />;
  }
  const shown = steps.slice(0, at + 1);
  const cast = story.lines.map((l) => l.who).filter((w, i, a) => w !== "n" && a.indexOf(w) === i).slice(0, 3);
  return (
    <>
      {chrome}
      <main className="stage story">
        <div className="stage-inner">
          <div className="story-title">
            <div className="story-cast">{radio ? <Radio aria-hidden className={cn("radio-icon", speaking && "on")} /> : cast.map((c) => <Character key={c} id={c} mood={line?.who === c && speaking ? "talk" : "idle"} className="story-figure" />)}</div>
            <h1>{plan.title}</h1>
          </div>
          {shown.map((s, k) => {
            if (s.kind === "question") {
              const q = story.questions[s.i]; const now = k === at;
              return (
                <section key={k} className="story-question">
                  <h2>{q.q}</h2>
                  <div className="options">
                    {order(s.i).map((o) => <button key={o} type="button" disabled={!now || wrongPicks.includes(o) || (chosen === 0 && o !== 0)} className={cn("option", (now ? chosen === 0 : true) && o === 0 && "correct", now && wrongPicks.includes(o) && "missed")} onClick={() => answer(o)}><span className="option-en">{q.options[o]}</span></button>)}
                  </div>
                </section>
              );
            }
            const l = story.lines[s.i]; const talking = k === at && speaking;
            if (radio) return k === at ? <div key={k} className="radio-line"><SayButton text={l.sa} big /><SayButton text={l.sa} slow /></div> : null;
            return (
              <div key={k} className={cn("story-line", l.who === "n" && "narration", k === at && "now")}>
                {l.who !== "n" && <Character id={l.who} portrait mood={talking ? "talk" : "idle"} className="story-face" label={characterName(l.who)} />}
                <div className={l.who === "n" ? "narration-text" : "bubble"}>
                  {l.who !== "n" && <span className="who">{characterName(l.who)}</span>}
                  <SayButton text={l.sa} />
                  <Sanskrit text={l.sa} size="md" />
                  {english.includes(s.i) ? <p className="story-en">{l.en}</p> : <button type="button" className="link" onClick={() => setEnglish((e) => [...e, s.i])}>Show English</button>}
                </div>
              </div>
            );
          })}
          <div ref={end} className="story-end" />
        </div>
      </main>
      <footer className={cn("answer-bar", chosen === 0 && "is-right")}>
        <div className="answer-inner"><div className="answer-text" aria-live="polite">{chosen === 0 ? <strong>साधु! Well done!</strong> : wrongPicks.length > 0 && <span className="left">Not that one. Try another.</span>}</div>
          <button type="button" className="btn btn-leaf" disabled={!solved} onClick={next}>Continue</button></div>
      </footer>
    </>
  );
};
