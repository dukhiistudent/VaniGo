"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Character } from "@/components/characters/character";
import { characterName, type Mood } from "@/components/characters/cast";
import { hasClip, say, sfx } from "@/lib/audio";
import type { Exercise } from "@/lib/lesson/types";
import { tidy, toIast } from "@/lib/sanskrit";
import { cn } from "@/lib/utils";

import { SayButton, Sanskrit, useRoman } from "./text";

export type Value = number | string | string[] | boolean | null;
type Of<T extends Exercise["type"]> = Extract<Exercise, { type: T }>;
export type Props<T extends Exercise["type"]> = {
  ex: Of<T>;
  value: Value;
  set: (v: Value) => void;
  locked: boolean;
  hints: boolean;
  who: string;
  mood: Mood;
  /** For exercises that finish by themselves. */
  done: (mistakes: number) => void;
};

/** Words for people in the story show the person themselves. */
const people: Record<string, string> = { "रामः": "rama", "सीता": "sita", "रावणः": "ravana" };

const Bold = ({ text }: { text: string }) => <>{text.split(/\*\*(.+?)\*\*/).map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p))}</>;

/** The character stands beside the sentence and says it. */
const Speaker = ({ who, mood, children }: { who: string; mood: Mood; children: React.ReactNode }) => (
  <div className="speaker">
    <Character id={who} mood={mood} className="speaker-figure" />
    <div className="bubble">{children}</div>
  </div>
);

const useKeys = (count: number, onPick: (i: number) => void, locked: boolean) => {
  const latest = useRef(onPick);
  useEffect(() => { latest.current = onPick; });
  useEffect(() => {
    if (locked) return;
    const h = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const i = Number(e.key) - 1;
      if (i >= 0 && i < count) latest.current(i);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [count, locked]);
};

export const Tip = ({ ex }: Props<"tip">) => (
  <div className="tip">
    <h1 className="ask">{ex.title}</h1>
    {ex.body.map((line, i) => <p key={i}><Bold text={line} /></p>)}
  </div>
);

export const Picture = ({ ex, value, set, locked }: Props<"picture">) => {
  const roman = useRoman();
  const choose = (i: number) => { if (locked) return; set(i); const t = ex.options[i].say; if (t && hasClip(t)) void say(t); else sfx("tap"); };
  useKeys(ex.options.length, choose, locked);
  return (
    <>
      <h1 className="ask">Which one is “{ex.en}”?</h1>
      <div className="cards" role="radiogroup" aria-label={`Which one is ${ex.en}?`}>
        {ex.options.map((o, i) => (
          <button key={i} type="button" role="radio" aria-checked={value === i} disabled={locked && value !== i} className={cn("option card-option", value === i && "picked")} onClick={() => choose(i)}>
            <span className="card-icon" aria-hidden>{people[o.text] ? <Character id={people[o.text]} still /> : o.icon}</span>
            <span lang="sa" className="option-sa">{o.text}</span>
            {roman && <span className="option-sub">{toIast(o.text)}</span>}
          </button>
        ))}
      </div>
    </>
  );
};

const Options = ({ options, value, choose, locked, label }: { options: { text: string; sa?: boolean; sub?: string }[]; value: Value; choose: (i: number) => void; locked: boolean; label: string }) => {
  const roman = useRoman();
  useKeys(options.length, choose, locked);
  return (
    <div className="options" role="radiogroup" aria-label={label}>
      {options.map((o, i) => (
        <button key={i} type="button" role="radio" aria-checked={value === i} disabled={locked && value !== i} className={cn("option", value === i && "picked")} onClick={() => !locked && choose(i)}>
          <kbd aria-hidden>{i + 1}</kbd>
          <span className="option-body">
            <span lang={o.sa ? "sa" : undefined} className={o.sa ? "option-sa" : "option-en"}>{tidy(o.text)}</span>
            {o.sa && roman && <span className="option-sub">{toIast(tidy(o.text))}</span>}
            {o.sub && <span className="option-sub">{o.sub}</span>}
          </span>
        </button>
      ))}
    </div>
  );
};

export const Choose = ({ ex, value, set, locked, hints, who, mood }: Props<"choose">) => {
  const single = !!ex.sa && [...ex.sa].length <= 2;
  useEffect(() => { if (ex.sa && hasClip(ex.sa)) void say(ex.sa); }, [ex.sa]);
  const choose = (i: number) => { set(i); const t = ex.options[i].say; if (t && hasClip(t)) void say(t); else sfx("tap"); };
  return (
    <>
      <h1 className="ask">{ex.ask}</h1>
      {ex.listen && ex.sa ? (
        <div className="listen"><SayButton text={ex.sa} big /><SayButton text={ex.sa} slow /></div>
      ) : ex.sa && (single ? <p className="glyph" lang="sa">{ex.sa}</p> : <Speaker who={who} mood={mood}><SayButton text={ex.sa} /><Sanskrit text={ex.sa} hints={hints && ex.sa.includes(" ")} size="lg" /></Speaker>)}
      <Options options={ex.options} value={value} choose={choose} locked={locked} label={ex.ask} />
    </>
  );
};

export const Build = ({ ex, value, set, locked, hints, who, mood }: Props<"build">) => {
  const roman = useRoman();
  const [picked, setPicked] = useState<number[]>([]);
  const sanskrit = ex.mode !== "toEn";
  useEffect(() => { if (ex.mode !== "toSa" && hasClip(ex.sa)) void say(ex.sa); }, [ex.mode, ex.sa]);
  const update = (next: number[]) => { setPicked(next); set(next.length ? next.map((i) => ex.tiles[i]) : null); };
  const add = (i: number) => { if (locked) return; sfx("tap"); update([...picked, i]); };
  const remove = (at: number) => { if (locked) return; sfx("tap"); update(picked.filter((_, k) => k !== at)); };
  const tile = (i: number) => (<><span lang={sanskrit ? "sa" : undefined}>{ex.tiles[i]}</span>{sanskrit && roman && <small>{toIast(ex.tiles[i])}</small>}</>);
  return (
    <>
      <h1 className="ask">{ex.mode === "listen" ? "Tap what you hear" : ex.mode === "toEn" ? "Write this in English" : "Write this in Sanskrit"}</h1>
      {ex.mode === "listen" ? (
        <div className="listen"><SayButton text={ex.sa} big /><SayButton text={ex.sa} slow /></div>
      ) : (
        <Speaker who={who} mood={mood}>{ex.mode === "toEn" ? <><SayButton text={ex.sa} /><Sanskrit text={ex.sa} hints={hints} size="lg" /></> : <span className="bubble-en">{ex.en}</span>}</Speaker>
      )}
      <div className="tray" aria-label="Your answer">
        {picked.map((i, at) => <button key={i} type="button" className="tile" onClick={() => remove(at)} disabled={locked}>{tile(i)}</button>)}
      </div>
      <div className="bank" aria-label="Words to choose from">
        {ex.tiles.map((_, i) => <button key={i} type="button" className={cn("tile", picked.includes(i) && "used")} disabled={locked || picked.includes(i)} onClick={() => add(i)}>{tile(i)}</button>)}
      </div>
      <span className="sr-only" aria-live="polite">{Array.isArray(value) ? value.join(" ") : ""}</span>
    </>
  );
};

export const TypeIn = ({ ex, value, set, locked, hints, who, mood }: Props<"type">) => {
  useEffect(() => { if (hasClip(ex.sa)) void say(ex.sa); }, [ex.sa]);
  const listen = ex.mode === "listen";
  return (
    <>
      <h1 className="ask">{listen ? "Type what you hear" : "Type this in English"}</h1>
      {listen ? <div className="listen"><SayButton text={ex.sa} big /><SayButton text={ex.sa} slow /></div> : <Speaker who={who} mood={mood}><SayButton text={ex.sa} /><Sanskrit text={ex.sa} hints={hints} size="lg" /></Speaker>}
      <textarea
        className="type-in"
        aria-label={listen ? "What you hear, in Sanskrit" : "English meaning"}
        placeholder={listen ? "Type it in English letters, such as ramah" : "Type in English"}
        value={typeof value === "string" ? value : ""}
        onChange={(e) => set(e.target.value.trim() ? e.target.value : null)}
        disabled={locked} autoFocus rows={3} maxLength={200} spellCheck={false} autoCapitalize="off" autoCorrect="off"
      />
    </>
  );
};

export const Pairs = ({ ex, done }: Props<"pairs">) => {
  const roman = useRoman();
  // Fixed order for this exercise: left column as given, right column rotated.
  const right = useMemo(() => ex.pairs.map((_, i) => (i * 2 + 1) % ex.pairs.length).filter((v, i, a) => a.indexOf(v) === i), [ex.pairs]);
  const order = right.length === ex.pairs.length ? right : [...ex.pairs.keys()].reverse();
  const [a, setA] = useState<number | null>(null);
  const [b, setB] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [miss, setMiss] = useState<[number, number] | null>(null);
  const mistakes = useRef(0);

  const settle = (x: number | null, y: number | null) => {
    if (x === null || y === null) return;
    setA(null); setB(null);
    if (x === y) {
      const next = [...matched, x];
      sfx("match"); setMatched(next);
      if (next.length === ex.pairs.length) window.setTimeout(() => done(mistakes.current), 350);
    } else {
      mistakes.current += 1; sfx("wrong"); setMiss([x, y]);
      window.setTimeout(() => setMiss(null), 500);
    }
  };
  const left = (i: number) => { const t = ex.pairs[i].sa; if (hasClip(t)) void say(t); else sfx("tap"); setA(i); settle(i, b); };
  const pickRight = (i: number) => { sfx("tap"); setB(i); settle(a, i); };
  return (
    <>
      <h1 className="ask">Match the pairs</h1>
      <div className="pairs">
        <div>{ex.pairs.map((p, i) => <button key={i} type="button" disabled={matched.includes(i)} aria-pressed={a === i} className={cn("option pair", a === i && "picked", matched.includes(i) && "matched", miss?.[0] === i && "missed")} onClick={() => left(i)}><span className="option-body"><span lang="sa" className="option-sa">{p.sa}</span>{roman && [...p.sa].length > 1 && <span className="option-sub">{toIast(p.sa)}</span>}</span></button>)}</div>
        <div>{order.map((i) => <button key={i} type="button" disabled={matched.includes(i)} aria-pressed={b === i} className={cn("option pair", b === i && "picked", matched.includes(i) && "matched", miss?.[1] === i && "missed")} onClick={() => pickRight(i)}><span className="option-en">{ex.pairs[i].en}</span></button>)}</div>
      </div>
    </>
  );
};

export const Blank = ({ ex, value, set, locked, who, mood }: Props<"blank">) => {
  const chosen = typeof value === "number" ? ex.options[value] : null;
  return (
    <>
      <h1 className="ask">Fill in the missing word</h1>
      <Speaker who={who} mood={mood}>
        <span className="blank-line">{ex.before && <Sanskrit text={ex.before} size="lg" />}<span className={cn("gap", chosen && "filled")} lang="sa">{chosen ?? "\u00a0"}</span>{ex.after && <Sanskrit text={ex.after} size="lg" />}</span>
        <span className="bubble-note">{ex.en}</span>
      </Speaker>
      <Options options={ex.options.map((text) => ({ text, sa: true }))} value={value} choose={(i) => { sfx("tap"); set(i); }} locked={locked} label="Missing word" />
    </>
  );
};

export const Chat = ({ ex, value, set, locked, hints, mood }: Props<"chat">) => (
  <>
    <h1 className="ask">Answer {characterName(ex.who)}</h1>
    <Speaker who={ex.who} mood={mood === "idle" ? "talk" : mood}><SayButton text={ex.sa} /><Sanskrit text={ex.sa} hints={hints} size="lg" /></Speaker>
    <Options options={ex.options.map((text) => ({ text, sa: true }))} value={value} choose={(i) => { sfx("tap"); set(i); }} locked={locked} label="Your reply" />
  </>
);

export const Judge = ({ ex, value, set, locked, hints, who, mood }: Props<"judge">) => (
  <>
    <h1 className="ask">Do these mean the same?</h1>
    <Speaker who={who} mood={mood}><SayButton text={ex.sa} /><Sanskrit text={ex.sa} hints={hints} size="lg" /></Speaker>
    <p className="judge-en">{ex.en}</p>
    <div className="judge" role="radiogroup" aria-label="Do these mean the same?">
      {[true, false].map((v) => <button key={String(v)} type="button" role="radio" aria-checked={value === v} disabled={locked && value !== v} className={cn("option", value === v && "picked")} onClick={() => { if (!locked) { sfx("tap"); set(v); } }}><span className="option-en">{v ? "Yes" : "No"}</span></button>)}
    </div>
  </>
);

export const Syllable = ({ ex, value, set, locked }: Props<"syllable">) => (
  <>
    <h1 className="ask">Add a vowel sign to make “{ex.target}”</h1>
    <p className="glyph" lang="sa">{ex.base}{typeof value === "string" ? value : ""}</p>
    <div className="signs" role="radiogroup" aria-label="Vowel signs">
      {ex.signs.map((s) => <button key={s} type="button" role="radio" aria-checked={value === s} aria-label={toIast(ex.base + s)} disabled={locked && value !== s} className={cn("option sign", value === s && "picked")} onClick={() => { if (!locked) { sfx("tap"); set(s); } }}><span lang="sa">{"◌" + s}</span></button>)}
    </div>
  </>
);

const SIZE = 300;
export const Trace = ({ ex, done }: Props<"trace">) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const targets = useRef<{ x: number; y: number }[]>([]);
  const size = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const finished = useRef(false);
  const [covered, setCovered] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let live = true;
    const c = canvas.current;
    const g = c?.getContext("2d", { willReadFrequently: true });
    if (!c || !g) return;
    if (hasClip(ex.letter)) void say(ex.letter);
    void document.fonts.load(`700 200px "Baloo 2"`, ex.letter).catch(() => undefined).then(() => {
      if (!live) return;
      const draw = (size: number) => {
        g.clearRect(0, 0, SIZE, SIZE);
        g.font = `700 ${size}px "Baloo 2", sans-serif`;
        g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = "#d9d4ee";
        const m = g.measureText(ex.letter);
        g.fillText(ex.letter, SIZE / 2 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, SIZE / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
        return m;
      };
      const m = draw(230);
      const wide = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      const tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      draw(230 * Math.min(1.25, (SIZE - 56) / Math.max(wide, tall)));
      const px = g.getImageData(0, 0, SIZE, SIZE).data;
      const list = [];
      for (let y = 4; y < SIZE; y += 7) for (let x = 4; x < SIZE; x += 7) if (px[(y * SIZE + x) * 4 + 3] > 128) list.push({ x, y });
      targets.current = list; size.current = list.length; finished.current = false; setCovered(0);
    });
    return () => { live = false; };
  }, [ex.letter, round]);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => { const r = e.currentTarget.getBoundingClientRect(); return { x: ((e.clientX - r.left) * SIZE) / r.width, y: ((e.clientY - r.top) * SIZE) / r.height }; };
  const ink = (to: { x: number; y: number }) => {
    const g = canvas.current?.getContext("2d");
    if (!g || finished.current) return;
    const from = last.current ?? to;
    g.strokeStyle = "#d93a2b"; g.lineWidth = 22; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(to.x + 0.01, to.y); g.stroke();
    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 6));
    for (let i = 0; i <= steps; i++) {
      const x = from.x + ((to.x - from.x) * i) / steps; const y = from.y + ((to.y - from.y) * i) / steps;
      targets.current = targets.current.filter((t) => Math.hypot(t.x - x, t.y - y) >= 17);
    }
    last.current = to;
    const part = size.current ? 1 - targets.current.length / size.current : 0;
    setCovered(part);
    if (part > 0.88 && !finished.current) { finished.current = true; sfx("match"); window.setTimeout(() => done(0), 500); }
  };
  return (
    <>
      <h1 className="ask">Trace the letter</h1>
      <p className="trace-tip">{ex.tip}</p>
      <div className="trace">
        <canvas ref={canvas} width={SIZE} height={SIZE} aria-label={`Trace ${toIast(ex.letter)}`} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = null; ink(point(e)); }} onPointerMove={(e) => { if (e.buttons) ink(point(e)); }} onPointerUp={() => { last.current = null; }} />
        <div className="trace-meter" aria-hidden><span style={{ width: `${Math.min(100, covered * 113)}%` }} /></div>
      </div>
      <div className="trace-actions">
        <button type="button" className="link" onClick={() => setRound((n) => n + 1)}>Clear</button>
        <button type="button" className="link" onClick={() => done(0)}>Skip tracing</button>
      </div>
    </>
  );
};
