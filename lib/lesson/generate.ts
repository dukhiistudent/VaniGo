import voice from "@/content/voice.json";
import {
  type Chat,
  type Drill,
  type Sentence,
  type Unit,
  type Word,
  getUnit,
  path,
  units,
} from "@/lib/course";
import { allLetters, letterGroups, vowelSigns } from "@/lib/letters";
import { baseForm, clipId, toIast, words } from "@/lib/sanskrit";

import type { Exercise, LessonPlan } from "./types";

const clips = new Set<string>(voice);
/** Listening exercises are only made for text that has a real recording. */
export const hasVoice = (text: string) => clips.has(clipId(text));

/* ---------- random helpers ---------- */
type Rng = () => number;
const rngFrom = (seed: number): Rng => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const shuffle = <T>(list: readonly T[], r: Rng): T[] => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = <T>(list: readonly T[], n: number, r: Rng) => shuffle(list, r).slice(0, n);

/** Put the right option among the wrong ones and say where it landed. */
const mixOptions = <T>(right: T, wrong: T[], r: Rng) => {
  const options = shuffle([right, ...wrong], r);
  return { options, answer: options.indexOf(right) };
};

/* ---------- vocabulary lookups ---------- */
const dictionary = new Set(units.flatMap((u) => u.words.map((w) => w.sa)));
const vocab = (text: string) => words(text).map(baseForm).filter((w) => dictionary.has(w));
const poolFor = (unit: Unit): Word[] => units.slice(0, Math.max(unit.n, 2)).flatMap((u) => u.words);
const otherWords = (w: Word, unit: Unit, n: number, r: Rng, need: (x: Word) => boolean = () => true) => {
  const near = shuffle(unit.words, r);
  const far = shuffle(poolFor(unit), r);
  const out: Word[] = [];
  for (const x of [...near, ...far, ...units.flatMap((u) => u.words)]) {
    if (out.length === n) break;
    if (x.sa !== w.sa && x.en !== w.en && need(x) && !out.some((o) => o.sa === x.sa || o.en === x.en)) out.push(x);
  }
  return out;
};

/* ---------- exercise makers ---------- */
type Draft = Exercise extends infer E ? (E extends { id: string } ? Omit<E, "id"> : never) : never;

const picture = (w: Word, unit: Unit, r: Rng, isNew = false): Draft => {
  const m = mixOptions(w, otherWords(w, unit, 2, r, (x) => !!x.icon && x.icon !== w.icon), r);
  return { type: "picture", words: [w.sa], isNew, en: w.en, answer: m.answer, options: m.options.map((o) => ({ text: o.sa, sa: true, icon: o.icon, say: o.sa })) };
};
const wordMeaning = (w: Word, unit: Unit, r: Rng, isNew = false): Draft => {
  const m = mixOptions(w, otherWords(w, unit, 2, r), r);
  return { type: "choose", ask: "What does this mean?", words: [w.sa], isNew, sa: w.sa, answer: m.answer, options: m.options.map((o) => ({ text: o.en })) };
};
const wordInSanskrit = (w: Word, unit: Unit, r: Rng): Draft => {
  const m = mixOptions(w, otherWords(w, unit, 2, r), r);
  return { type: "choose", ask: `Which one means “${w.en}”?`, words: [w.sa], answer: m.answer, options: m.options.map((o) => ({ text: o.sa, sa: true, say: o.sa })) };
};
const introduce = (w: Word, unit: Unit, r: Rng) => (w.icon ? picture(w, unit, r, true) : wordMeaning(w, unit, r, true));

const pairs = (list: Word[], r: Rng, audio = false): Draft => ({
  type: "pairs", audio, words: list.map((w) => w.sa), pairs: pick(list, 5, r).map(({ sa, en }) => ({ sa, en })),
});

const FIXED = new Set(["न", "च", "अपि", "इति", "मा", "वा", "किम्", "किं", "यदि", "यदा", "यथा", "यत्र", "यः", "यत्", "तर्हि", "एव", "सह", "विना", "इव", "तदा", "तत्र", "समीपे", "स्म"]);
const englishTiles = (en: string) => en.replace(/[.!?,“”"]/g, "").split(/\s+/).filter(Boolean);

const build = (s: Sentence, mode: "toEn" | "toSa" | "listen", unit: Unit, r: Rng): Draft => {
  const others = unit.sentences.filter((x) => x.sa !== s.sa);
  if (mode === "toEn") {
    const accept = [s.en, ...s.alt].map(englishTiles);
    const have = new Set(accept[0].map((w) => w.toLowerCase()));
    const spare = shuffle([...new Set(others.flatMap((x) => englishTiles(x.en)))].filter((w) => !have.has(w.toLowerCase())), r);
    return { type: "build", mode, words: vocab(s.sa), sa: s.sa, en: s.en, accept, tiles: shuffle([...accept[0], ...spare.slice(0, accept[0].length > 6 ? 3 : 4)], r) };
  }
  const target = words(s.sa);
  const have = new Set(target.map(baseForm));
  const spare = shuffle([...new Set(others.flatMap((x) => words(x.sa)))].filter((w) => !have.has(baseForm(w))), r);
  return {
    type: "build", mode, words: vocab(s.sa), sa: s.sa, en: s.en, accept: [target],
    // Endings carry the meaning in Sanskrit, so other word orders are right too.
    anyOrder: mode === "toSa" && !target.some((w) => FIXED.has(w)),
    tiles: shuffle([...target, ...spare.slice(0, Math.min(3, Math.max(2, 7 - target.length)))], r),
  };
};
const typeIn = (s: Sentence, mode: "toEn" | "listen"): Draft => ({ type: "type", mode, words: vocab(s.sa), sa: s.sa, en: s.en, accept: mode === "toEn" ? [s.en, ...s.alt] : [s.sa] });

const sentenceMeaning = (s: Sentence, unit: Unit, r: Rng, listen = false): Draft => {
  const wrong = pick(unit.sentences.filter((x) => x.en !== s.en), 2, r);
  const m = mixOptions(s, wrong, r);
  return { type: "choose", ask: listen ? "What did you hear?" : "What does this mean?", words: vocab(s.sa), sa: s.sa, listen, reveal: s.en, answer: m.answer, options: m.options.map((o) => (listen ? { text: o.sa, sa: true } : { text: o.en })) };
};
const blank = (d: Drill, r: Rng): Draft => {
  const m = mixOptions(d.options[0], d.options.slice(1), r);
  return { type: "blank", words: vocab(`${d.before} ${d.options[0]} ${d.after}`), before: d.before, after: d.after, en: d.en, ...m };
};
const chat = (c: Chat, r: Rng): Draft => {
  const m = mixOptions(c.reply, c.wrong, r);
  return { type: "chat", words: vocab(`${c.sa} ${c.reply}`), who: c.who, sa: c.sa, en: c.en, replyEn: c.replyEn, options: m.options, answer: m.answer };
};
const judge = (s: Sentence, unit: Unit, r: Rng): Draft => {
  const answer = r() < 0.5;
  const near = unit.sentences.filter((x) => x.en !== s.en && !s.alt.includes(x.en));
  return { type: "judge", words: vocab(s.sa), sa: s.sa, en: answer ? s.en : pick(near, 1, r)[0].en, answer, right: s.en };
};

/** Recorded sentences become listening practice; others become reading. */
const listenOr = (s: Sentence, unit: Unit, r: Rng, kind: "build" | "choose" | "type"): Draft => {
  if (hasVoice(s.sa)) return kind === "build" ? build(s, "listen", unit, r) : kind === "choose" ? sentenceMeaning(s, unit, r, true) : typeIn(s, "listen");
  return kind === "build" ? build(s, "toSa", unit, r) : kind === "choose" ? sentenceMeaning(s, unit, r) : typeIn(s, "toEn");
};

/* ---------- lessons ---------- */
const wordsLesson = (unit: Unit, half: 0 | 1, r: Rng): Draft[] => {
  const w = unit.words.slice(half * 6, half * 6 + 6);
  const s = unit.sentences.slice(half * 3, half * 3 + 3);
  return [
    introduce(w[0], unit, r), introduce(w[1], unit, r), wordInSanskrit(w[0], unit, r), introduce(w[2], unit, r),
    build(s[0], "toEn", unit, r), introduce(w[3], unit, r), wordMeaning(w[2], unit, r), introduce(w[4], unit, r),
    judge(s[1], unit, r), introduce(w[5], unit, r), pairs(w, r), wordInSanskrit(w[4], unit, r),
    build(s[2], "toEn", unit, r), blank(unit.drills[half], r),
  ];
};
const grammarLesson = (unit: Unit, r: Rng): Draft[] => {
  const s = unit.sentences; const d = unit.drills;
  return [
    { type: "tip", words: [], title: unit.tip.title, body: unit.tip.body },
    blank(d[0], r), build(s[6], "toEn", unit, r), blank(d[1], r), build(s[6], "toSa", unit, r), sentenceMeaning(s[7], unit, r),
    blank(d[2], r), build(s[7], "toSa", unit, r), judge(s[8], unit, r), blank(d[3], r), build(s[8], "toSa", unit, r), typeIn(s[9], "toEn"), blank(d[4], r),
  ];
};
const talkLesson = (unit: Unit, r: Rng): Draft[] => {
  const s = unit.sentences; const c = unit.chats;
  return [
    pairs(unit.words, r), chat(c[0], r), listenOr(s[10], unit, r, "choose"), build(s[10], "toEn", unit, r), chat(c[1], r),
    listenOr(s[11], unit, r, "build"), judge(s[12], unit, r), build(s[13], "toSa", unit, r), chat(c[2], r),
    listenOr(s[12], unit, r, "type"), sentenceMeaning(s[13], unit, r),
  ];
};
const mixed = (unit: Unit, r: Rng, n: number, hard = false): Draft[] => {
  const s = shuffle(unit.sentences, r); const w = shuffle(unit.words, r); const d = shuffle(unit.drills, r);
  const easy: Draft[] = [
    pairs(unit.words, r), build(s[0], "toEn", unit, r), blank(d[0], r), wordMeaning(w[0], unit, r), listenOr(s[1], unit, r, "build"),
    chat(pick(unit.chats, 1, r)[0], r), typeIn(s[2], "toEn"), wordInSanskrit(w[1], unit, r), build(s[3], "toSa", unit, r), blank(d[1], r),
    judge(s[4], unit, r), listenOr(s[5], unit, r, "choose"), build(s[6], "toSa", unit, r), typeIn(s[7], "toEn"), blank(d[2], r),
  ];
  const tough: Draft[] = [
    build(s[0], "toSa", unit, r), typeIn(s[1], "toEn"), blank(d[0], r), listenOr(s[2], unit, r, "type"), build(s[3], "toSa", unit, r), typeIn(s[4], "toEn"),
    blank(d[1], r), chat(pick(unit.chats, 1, r)[0], r), build(s[5], "toSa", unit, r), typeIn(s[6], "toEn"), listenOr(s[7], unit, r, "build"), typeIn(s[8], "toEn"),
  ];
  return (hard ? tough : easy).slice(0, n);
};
const reviewLesson = (unit: Unit, r: Rng): Draft[] => {
  const own = mixed(unit, r, 13);
  const earlier = pick(units.slice(0, unit.n - 1), 2, r).map((u) => build(pick(u.sentences, 1, r)[0], "toEn", u, r));
  return [...own.slice(0, 6), ...earlier.slice(0, 1), ...own.slice(6), ...earlier.slice(1)];
};

const letterLesson = (id: string, r: Rng): { title: string; drafts: Draft[] } | null => {
  const group = letterGroups.find((g) => g.id === id);
  if (!group) return null;
  const L = group.letters;
  const say = (ch: string) => toIast(ch);
  const near = (ch: string, n: number) => pick([...L, ...L, ...allLetters].filter((x, i, a) => x.ch !== ch && a.findIndex((y) => y.ch === x.ch) === i), n, r);
  const toSound = (ch: string, isNew = false): Draft => {
    const m = mixOptions(ch, near(ch, 3).map((x) => x.ch), r);
    return { type: "choose", ask: "Which sound does this make?", words: [], isNew, sa: ch, answer: m.answer, options: m.options.map((o) => ({ text: say(o), sub: allLetters.find((x) => x.ch === o)?.tip })) };
  };
  const toLetter = (ch: string): Draft => {
    const m = mixOptions(ch, near(ch, 3).map((x) => x.ch), r);
    return { type: "choose", ask: `Which letter is “${say(ch)}”?`, words: [], answer: m.answer, options: m.options.map((o) => ({ text: o, sa: true, say: o })) };
  };
  const syllable = (ch: string): Draft => {
    const right = pick(vowelSigns.filter((v) => v.sign), 1, r)[0].sign;
    const signs = shuffle([right, ...pick(vowelSigns.filter((v) => v.sign && v.sign !== right), 3, r).map((v) => v.sign)], r);
    return { type: "syllable", words: [], base: ch, signs, answer: right, target: toIast(ch + right) };
  };
  const vowels = id === "letters-1" || id === "letters-2";
  const drafts: Draft[] = [{ type: "tip", words: [], title: group.title, body: [group.note, ...L.map((l) => `**${l.ch}** ${say(l.ch)}, like ${l.tip}`)] }];
  L.forEach((l, i) => {
    drafts.push(toSound(l.ch, true), { type: "trace", words: [], letter: l.ch, tip: `${say(l.ch)}, like ${l.tip}` });
    if (i % 2) drafts.push(toLetter(L[i - 1].ch));
  });
  drafts.push({ type: "pairs", words: [], pairs: pick(L, 5, r).map((l) => ({ sa: l.ch, en: say(l.ch) })) });
  if (!vowels) drafts.push(...pick(L, 3, r).map((l) => syllable(l.ch)));
  return { title: group.title, drafts };
};

const practiceWords = (started: Unit[], weak: string[], r: Rng): Draft[] => {
  const known = started.flatMap((u) => u.words.map((w) => ({ w, u })));
  const chosen = [...weak.map((s) => known.find((k) => k.w.sa === s)).filter((k) => !!k), ...shuffle(known, r)]
    .filter((k, i, a) => a.findIndex((x) => x.w.sa === k.w.sa) === i).slice(0, 8);
  const extra = pick(started, 1, r)[0];
  return [
    ...chosen.slice(0, 4).map((k) => wordMeaning(k.w, k.u, r)), pairs(chosen.map((k) => k.w), r),
    ...chosen.slice(4, 8).map((k) => wordInSanskrit(k.w, k.u, r)), ...pick(extra.sentences, 2, r).map((s) => build(s, "toEn", extra, r)),
  ];
};
const practiceListening = (started: Unit[], r: Rng): Draft[] => {
  const recorded = shuffle(started.flatMap((u) => u.sentences.map((s) => ({ s, u }))).filter((x) => hasVoice(x.s.sa)), r).slice(0, 10);
  const kinds = ["choose", "build", "type"] as const;
  return recorded.map(({ s, u }, i) => listenOr(s, u, r, kinds[i % 3]));
};

export type Context = { started: Unit[]; weak: string[]; seed: number };

const number = (drafts: Draft[]): Exercise[] => drafts.map((d, i) => ({ ...d, id: `e${i}` }) as Exercise);

export const buildPlan = (id: string, ctx: Context): LessonPlan | null => {
  const r = rngFrom(ctx.seed);
  const m = id.match(/^u(\d+)-l([1-6])$/);
  if (m) {
    const unit = getUnit(Number(m[1]));
    const info = path.find((l) => l.id === id);
    if (!unit || !info) return null;
    if (info.kind === "story") return { id, title: unit.story.title, mode: "story", hints: true, exercises: [], story: unit.story };
    const drafts =
      info.index === 1 ? wordsLesson(unit, 0, r) : info.index === 2 ? wordsLesson(unit, 1, r) : info.kind === "grammar" ? grammarLesson(unit, r) : info.kind === "talk" ? talkLesson(unit, r) : reviewLesson(unit, r);
    return { id, title: info.title, mode: "lesson", hints: info.kind !== "review", exercises: number(drafts) };
  }
  const special = id.match(/^(legendary|jump|radio)-u(\d+)$/);
  if (special) {
    const unit = getUnit(Number(special[2]));
    if (!unit) return null;
    if (special[1] === "legendary") return { id, title: `Legendary: ${unit.title}`, mode: "lesson", hints: false, maxMistakes: 3, exercises: number(mixed(unit, r, 12, true)) };
    if (special[1] === "radio") return { id, title: unit.story.title, mode: "radio", hints: true, exercises: [], story: unit.story };
    if (unit.n < 2) return null;
    const earlier = units.slice(0, unit.n - 1);
    const drafts = Array.from({ length: 15 }, (_, i) => mixed(earlier[Math.floor((i * earlier.length) / 15)], r, 15)[1 + (i % 14)]);
    return { id, title: `Jump to ${unit.title}`, mode: "lesson", hints: false, maxMistakes: 3, exercises: number(drafts) };
  }
  if (id.startsWith("letters-")) {
    const l = letterLesson(id, r);
    return l && { id, title: l.title, mode: "lesson", hints: true, exercises: number(l.drafts) };
  }
  if (id === "practice-words") return { id, title: "Word practice", mode: "lesson", hints: true, exercises: number(practiceWords(ctx.started, ctx.weak, r)) };
  if (id === "practice-listening") {
    const drafts = practiceListening(ctx.started, r);
    return drafts.length < 5 ? null : { id, title: "Listening practice", mode: "lesson", hints: true, exercises: number(drafts) };
  }
  if (id === "practice-rush") return { id, title: "Match rush", mode: "rush", hints: false, exercises: [], rush: shuffle(ctx.started.flatMap((u) => u.words), r).map(({ sa, en }) => ({ sa, en })) };
  return null;
};

/** XP for finishing, before the bonus for a perfect run. */
export const baseXp = (id: string): number =>
  id.startsWith("legendary-") ? 40 : /-l5$/.test(id) ? 15 : /-l6$/.test(id) ? 15 : id.startsWith("jump-") ? 20 : id.startsWith("u") || id.startsWith("letters-") ? 10 : 10;

