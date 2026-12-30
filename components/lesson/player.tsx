"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Volume2, VolumeX, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Character } from "@/components/characters/character";
import type { Mood } from "@/components/characters/cast";
import { hasClip, isMuted, preloadSfx, say, setMuted, sfx, stopSpeaking } from "@/lib/audio";
import { checkEnglish, checkSanskrit, checkTiles } from "@/lib/lesson/answers";
import type { Exercise, LessonPlan } from "@/lib/lesson/types";
import { tidy, toIast } from "@/lib/sanskrit";
import { cn } from "@/lib/utils";

import { Blank, Build, Chat, Choose, Judge, Pairs, Picture, type Props, Syllable, Tip, Trace, TypeIn, type Value } from "./exercises";
import { Result } from "./result";
import { Rush } from "./rush";
import { Story } from "./story";
import { RomanContext } from "./text";

type Feedback = { ok: boolean; heading: string; answer?: string; answerSa?: string; meaning?: string; note?: string };
const PRAISE = [["साधु", "Well done"], ["उत्तमम्", "Excellent"], ["शोभनम्", "Lovely"], ["अतीव सुन्दरम्", "Beautiful"]];

const judgeAnswer = (ex: Exercise, value: Value): Omit<Feedback, "heading"> => {
  switch (ex.type) {
    case "picture": return { ok: value === ex.answer, answerSa: ex.options[ex.answer].text, meaning: ex.en };
    case "choose": { const o = ex.options[ex.answer]; return { ok: value === ex.answer, [o.sa ? "answerSa" : "answer"]: o.text, meaning: ex.reveal && o.text !== ex.reveal ? ex.reveal : undefined }; }
    case "blank": return { ok: value === ex.answer, answerSa: `${ex.before} ${ex.options[ex.answer]} ${ex.after}`.trim(), meaning: ex.en };
    case "chat": return { ok: value === ex.answer, answerSa: ex.options[ex.answer], meaning: ex.replyEn };
    case "judge": return { ok: value === ex.answer, answer: ex.right };
    case "syllable": return { ok: value === ex.answer, answerSa: ex.base + ex.answer };
    case "build": {
      const r = checkTiles(value as string[], ex.accept, ex.anyOrder);
      return { ok: r.ok, note: r.reordered ? "Your word order works too. This is the usual order:" : undefined, ...(ex.mode === "toEn" ? { answer: ex.en } : { answerSa: ex.sa, meaning: ex.en }) };
    }
    case "type": {
      const r = ex.mode === "toEn" ? checkEnglish(String(value), ex.accept) : checkSanskrit(String(value), ex.sa);
      return { ok: r.ok, note: r.typo ? "Right, with a small spelling slip:" : undefined, ...(ex.mode === "toEn" ? { answer: ex.en } : { answerSa: ex.sa, meaning: ex.en }) };
    }
    default: return { ok: true };
  }
};

const views = { tip: Tip, picture: Picture, choose: Choose, build: Build, type: TypeIn, pairs: Pairs, blank: Blank, chat: Chat, judge: Judge, trace: Trace, syllable: Syllable } as unknown as Record<Exercise["type"], React.ComponentType<Props<Exercise["type"]>>>;
const isListening = (ex: Exercise) => ("mode" in ex && ex.mode === "listen") || (ex.type === "choose" && !!ex.listen);

const ROMAN_KEY = "vanigo-roman";

export const Player = (props: { plan: LessonPlan; cast: string[]; field: string }) => {
  // Keep the first plan: saving progress refreshes the page, which would shuffle a new one.
  const [{ plan, cast, field }] = useState(props);
  const router = useRouter();
  const back = plan.id.startsWith("letters-") ? "/letters" : /^(practice|radio)-/.test(plan.id) ? "/practice" : "/learn";
  const [roman, setRoman] = useState(true);
  const [muted, setMutedState] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    preloadSfx();
    sfx("start");
    // Settings live in the browser, so they are read after the page loads.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMutedState(isMuted());
    try { setRoman(localStorage.getItem(ROMAN_KEY) !== "0"); } catch { /* private browsing */ }
    return stopSpeaking;
  }, []);
  useEffect(() => { if (leaving) dialog.current?.showModal(); else dialog.current?.close(); }, [leaving]);

  const [progress, setProgress] = useState(0);
  const chrome = (
    <header className="lesson-bar">
      <button type="button" className="icon-btn" aria-label="Leave the lesson" onClick={() => setLeaving(true)}><X aria-hidden /></button>
      <div className="meter" role="progressbar" aria-label="Lesson progress" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${Math.max(3, progress * 100)}%` }} /></div>
      <button type="button" className={cn("roman-btn", roman && "on")} aria-pressed={roman} title="Show the English spelling of Sanskrit words" onClick={() => { const v = !roman; setRoman(v); try { localStorage.setItem(ROMAN_KEY, v ? "1" : "0"); } catch { /* private browsing */ } }}>अ/a</button>
      <button type="button" className="icon-btn" aria-label={muted ? "Turn sound effects on" : "Turn sound effects off"} onClick={() => { setMuted(!muted); setMutedState(!muted); }}>{muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}</button>
    </header>
  );
  return (
    <RomanContext.Provider value={roman}>
      <div className="lesson" data-field={field}>
        {plan.mode === "story" || plan.mode === "radio" ? <Story plan={plan} back={back} chrome={chrome} onProgress={setProgress} />
          : plan.mode === "rush" ? <Rush plan={plan} who={cast[0]} back={back} chrome={chrome} onProgress={setProgress} />
          : <Exercises plan={plan} cast={cast} back={back} chrome={chrome} onProgress={setProgress} />}
        <dialog ref={dialog} className="leave" onClose={() => setLeaving(false)}>
          <Character id={cast[0]} mood="sad" className="leave-figure" />
          <h2>Leave this lesson?</h2>
          <p>You’ll lose your progress in it.</p>
          <button type="button" className="btn btn-leaf" onClick={() => setLeaving(false)}>Keep learning</button>
          <button type="button" className="link" onClick={() => router.push(back)}>Leave</button>
        </dialog>
      </div>
    </RomanContext.Provider>
  );
};

const Exercises = ({ plan, cast, back, chrome, onProgress }: { plan: LessonPlan; cast: string[]; back: string; chrome: React.ReactNode; onProgress: (p: number) => void }) => {
  const [queue, setQueue] = useState(plan.exercises);
  const [at, setAt] = useState(0);
  const [value, setValue] = useState<Value>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [combo, setCombo] = useState(0);
  const [solved, setSolved] = useState(0);
  const [right, setRight] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);

  const ex = queue[at];
  const who = cast[at % cast.length];
  const total = plan.exercises.length;
  const out = plan.maxMistakes !== undefined && mistakes >= plan.maxMistakes;
  useEffect(() => { onProgress(Math.min(1, solved / total)); }, [onProgress, solved, total]);

  const next = useCallback(() => {
    stopSpeaking();
    setFeedback(null); setValue(null); setAt((n) => n + 1);
    window.scrollTo({ top: 0 });
  }, []);

  const check = useCallback(() => {
    if (!ex || value === null) return;
    const r = judgeAnswer(ex, value);
    (r.ok ? setRight : setWrong)((list) => [...new Set([...list, ...ex.words])]);
    if (r.ok) {
      const run = combo + 1; setCombo(run); setSolved((n) => n + 1);
      sfx(run % 5 === 0 ? "combo" : "correct");
      const [sa, en] = PRAISE[(at + run) % PRAISE.length];
      setFeedback({ ...r, heading: run % 5 === 0 ? `${run} in a row!` : `${sa}! ${en}!` });
    } else {
      setCombo(0); setMistakes((n) => n + 1); sfx("wrong");
      // Missed exercises come back at the end, so every lesson ends with a win.
      if (plan.maxMistakes === undefined) setQueue((q) => [...q, { ...ex, id: `${ex.id}r`, isNew: false }]);
      else setSolved((n) => n + 1);
      setFeedback({ ...r, heading: "Not quite" });
    }
    const line = r.answerSa ?? ("sa" in ex ? ex.sa : undefined);
    if (line && hasClip(line) && !isListening(ex)) window.setTimeout(() => void say(line), 750);
  }, [at, combo, ex, plan.maxMistakes, value]);

  const selfDone = useCallback((slips: number) => {
    if (slips <= 1) setRight((list) => [...new Set([...list, ...ex.words])]);
    setSolved((n) => n + 1);
    setFeedback({ ok: true, heading: slips === 0 ? `${PRAISE[0][0]}! ${PRAISE[0][1]}!` : "All matched" });
    sfx("correct");
  }, [ex]);

  const skipListening = () => {
    setQueue((q) => q.filter((e, i) => i < at || !isListening(e)));
    setSolved((n) => n + queue.slice(at).filter((e) => isListening(e) && !e.id.endsWith("r")).length);
    setValue(null); stopSpeaking();
  };

  const isTip = ex?.type === "tip";
  const auto = ex?.type === "pairs" || ex?.type === "trace";
  const main = useMemo(() => () => { if (feedback) next(); else if (isTip) { setSolved((n) => n + 1); next(); } else check(); }, [check, feedback, isTip, next]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.shiftKey || document.querySelector("dialog[open]")) return;
      if (e.target instanceof HTMLButtonElement && !feedback && !e.target.closest(".option,.tile")) return;
      e.preventDefault(); main();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [feedback, main]);

  if (out && !feedback)
    return (
      <main className="result">
        <Character id={cast[0]} mood="sad" className="result-figure" />
        <h1>That was {plan.maxMistakes} mistakes</h1>
        <p className="result-note">This one is strict. Practise the lessons once more, then try again.</p>
        <div className="result-actions"><Link href={back} className="btn btn-plain">Back</Link><a href={`/lesson/${plan.id}`} className="btn btn-leaf">Try again</a></div>
      </main>
    );
  if (!ex)
    return <Result who={cast[0]} back={back} title={plan.id.startsWith("legendary-") ? "Legendary!" : plan.id.startsWith("jump-") ? "You jumped ahead!" : mistakes === 0 ? "A perfect lesson!" : "Lesson complete!"} result={{ lessonId: plan.id, total, mistakes, right, wrong }} />;

  const View = views[ex.type];
  const mood: Mood = feedback ? (feedback.ok ? "happy" : "sad") : "idle";
  return (
    <>
      {chrome}
      <main className="stage" key={`${ex.id}-${at}`}>
        <div className="stage-inner">
          {ex.isNew && <p className="flag flag-new">New word</p>}
          {ex.id.endsWith("r") && <p className="flag flag-again">Let’s try this one again</p>}
          <View ex={ex} value={value} set={setValue} locked={!!feedback} hints={plan.hints} who={who} mood={mood} done={selfDone} />
        </div>
      </main>
      <footer className={cn("answer-bar", feedback && (feedback.ok ? "is-right" : "is-wrong"))}>
        <div className="answer-inner">
          <div className="answer-text" aria-live="assertive">
            {feedback && (
              <>
                <strong>{feedback.heading}</strong>
                {(!feedback.ok || feedback.note) && (feedback.answer || feedback.answerSa) && (
                  <p>{feedback.note ?? "Answer:"} {feedback.answerSa ? <><span lang="sa">{tidy(feedback.answerSa)}</span>{roman(feedback.answerSa)}</> : feedback.answer}</p>
                )}
                {feedback.meaning && !(ex.type === "blank" || ex.type === "picture") && <p>Meaning: {feedback.meaning}</p>}
              </>
            )}
            {!feedback && isListening(ex) && <button type="button" className="link" onClick={skipListening}>Can’t listen now</button>}
            {!feedback && plan.maxMistakes !== undefined && <span className="left">{plan.maxMistakes - mistakes} {plan.maxMistakes - mistakes === 1 ? "mistake" : "mistakes"} left</span>}
          </div>
          {(!auto || feedback) && <button type="button" className={cn("btn", feedback && !feedback.ok ? "btn-red" : "btn-leaf")} disabled={!feedback && !isTip && value === null} onClick={main}>{feedback || isTip ? "Continue" : "Check"}</button>}
        </div>
      </footer>
    </>
  );
};

const roman = (text: string) => <span className="answer-roman"> {toIast(tidy(text))}</span>;
