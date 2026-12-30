import { baseForm, toIast, words } from "@/lib/sanskrit";

const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/g, "cannot"], [/\bcan not\b/g, "cannot"], [/\bwon't\b/g, "will not"],
  [/n't\b/g, " not"], [/\bi'm\b/g, "i am"], [/\bi'll\b/g, "i will"],
  [/\b(you|we|they)'re\b/g, "$1 are"], [/\b(you|we|they|he|she|it)'ll\b/g, "$1 will"],
  [/\b(he|she|it|there|what|who|where)'s\b/g, "$1 is"],
  [/\b(what|who|where)s\b/g, "$1 is"], [/\bim\b/g, "i am"], [/\bdont\b/g, "do not"],
];
const SMALL = new Set(["a", "an", "the", "do", "does", "that"]);

/** Reduce English to its meaning: "She is reading" and "She reads" match. */
export const meaning = (text: string): string[] => {
  let t = text.toLowerCase().replace(/[’`]/g, "'");
  for (const [from, to] of CONTRACTIONS) t = t.replace(from, to);
  const raw = t.replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean);
  const out: string[] = [];
  raw.forEach((w, i) => {
    if (SMALL.has(w)) return;
    if (/^(is|am|are)$/.test(w) && raw.slice(i + 1, i + 5).some((x) => x.length > 4 && x.endsWith("ing"))) return;
    let s = w;
    if (s.length > 4 && s.endsWith("ing")) s = s.slice(0, -3);
    else if (s.length > 4 && s.endsWith("ies")) s = `${s.slice(0, -3)}y`;
    else if (s.length > 4 && /(sh|ch|ss|o)es$/.test(s)) s = s.slice(0, -2);
    else if (s.length > 3 && s.endsWith("s") && !/(ss|'s)$/.test(s)) s = s.slice(0, -1);
    if (s.length > 3) s = s.replace(/(.)\1$/, "$1").replace(/e$/, "");
    out.push(s);
  });
  return out;
};

const distance = (a: string, b: string): number => {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const keep = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = keep;
    }
  }
  return row[b.length];
};

export type Verdict = { ok: boolean; typo?: boolean };

export const checkEnglish = (given: string, accept: string[]): Verdict => {
  const g = meaning(given);
  if (!g.length) return { ok: false };
  let typo = false;
  for (const a of accept) {
    const m = meaning(a);
    if (m.length !== g.length) continue;
    let slips = 0;
    const same = m.every((w, i) => {
      if (w === g[i]) return true;
      // Forgive one slipped letter, but only in longer words.
      if (w.length >= 5 && distance(w, g[i]) === 1) return ++slips <= 1;
      return false;
    });
    if (same && slips === 0) return { ok: true };
    if (same) typo = true;
  }
  return typo ? { ok: true, typo: true } : { ok: false };
};

/** Compare Sanskrit loosely, so learners can type rama, rāma or राम. */
const plainSound = (text: string): string =>
  toIast(words(text).map(baseForm).join(" "))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z ]/g, "")
    .replace(/sh/g, "s").replace(/ch/g, "c").replace(/aa/g, "a").replace(/ee|ii/g, "i").replace(/oo|uu/g, "u").replace(/w/g, "v")
    .replace(/ri/g, "r")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.replace(/h$/, "").replace(/aha$/, "a").replace(/iha$/, "i").replace(/uha$/, "u"))
    .join(" ");

export const checkSanskrit = (given: string, target: string): Verdict => {
  const a = plainSound(given);
  const b = plainSound(target);
  if (!a) return { ok: false };
  if (a === b) return { ok: true };
  const slips = distance(a, b);
  return slips <= Math.floor(b.length / 9) ? { ok: true, typo: true } : { ok: false };
};

export const checkTiles = (
  given: string[],
  accept: string[][],
  anyOrder?: boolean
): { ok: boolean; reordered?: boolean } => {
  const key = (t: string[]) => t.map((w) => baseForm(w).toLowerCase()).join(" ");
  if (accept.some((a) => key(a) === key(given))) return { ok: true };
  if (anyOrder && accept.some((a) => key([...a].sort()) === key([...given].sort())))
    return { ok: true, reordered: true };
  return { ok: false };
};
