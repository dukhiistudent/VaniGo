"use client";

import { useEffect, useRef, useState } from "react";

import { BookOpen, Check, Lock, MessageCircle, PenLine, ScrollText, Trophy, X } from "lucide-react";
import Link from "next/link";

import type { LessonKind, PathLesson, Unit } from "@/lib/course";
import { toIast } from "@/lib/sanskrit";

const icons: Record<LessonKind, typeof Check> = { words: BookOpen, grammar: PenLine, talk: MessageCircle, story: ScrollText, review: Trophy };

export const PathNode = ({ lesson, state, x, first }: { lesson: PathLesson; state: "done" | "now" | "locked"; x: number; first: boolean }) => {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLLIElement>(null);
  useEffect(() => { if (state === "now" && !first) box.current?.scrollIntoView({ block: "center", behavior: "instant" }); }, [first, state]);
  useEffect(() => {
    if (!open) return;
    const h = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", h); document.addEventListener("keydown", h);
    return () => { document.removeEventListener("pointerdown", h); document.removeEventListener("keydown", h); };
  }, [open]);
  const Icon = state === "done" ? Check : state === "locked" ? Lock : icons[lesson.kind];
  return (
    <li ref={box} style={{ "--x": `${x}px`, zIndex: open ? 20 : 1, marginTop: state === "now" ? 34 : 0 } as React.CSSProperties}>
      {state === "now" && !open && <span className="start-flag" aria-hidden>Start</span>}
      <button type="button" className={`node node-${state}`} aria-expanded={open} aria-label={`${lesson.title}, ${state === "done" ? "finished" : state === "now" ? "ready to start" : "locked"}`} onClick={() => setOpen(!open)}><Icon aria-hidden strokeWidth={2.8} /></button>
      {open && (
        <div className="pop"><h4>{lesson.title}</h4>
          {state === "locked" ? <p>Finish the lessons before this one to unlock it.</p> : <><p>{state === "done" ? "You’ve finished this. Play it again for more XP." : `Lesson ${lesson.index} of 6`}</p><Link href={`/lesson/${lesson.id}`} prefetch={false} className="btn btn-gold">{state === "done" ? "Practise again" : "Start"}</Link></>}
        </div>
      )}
    </li>
  );
};

export const Guide = ({ unit }: { unit: Unit }) => {
  const box = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="btn btn-gold" onClick={() => box.current?.showModal()}>Guide</button>
      <dialog ref={box} className="guide" aria-label={`Guide to ${unit.title}`} onClick={(e) => { if (e.target === box.current) box.current.close(); }}>
        <button type="button" className="icon-btn guide-close" aria-label="Close" onClick={() => box.current?.close()}><X aria-hidden /></button>
        <h2>{unit.tip.title}</h2>
        {unit.tip.body.map((l, i) => <p key={i}>{l.split(/\*\*(.+?)\*\*/).map((p, k) => (k % 2 ? <strong key={k}>{p}</strong> : p))}</p>)}
        <h3>Words in this unit</h3>
        <ul>{unit.words.map((w) => <li key={w.sa}><span><span lang="sa">{w.sa}</span> {toIast(w.sa)}</span><span>{w.en}</span></li>)}</ul>
      </dialog>
    </>
  );
};

