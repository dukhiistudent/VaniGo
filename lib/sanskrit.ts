/** Helpers for Devanagari text: romanisation, splitting and comparing. */

const VOWELS: Record<string, string> = {
  अ: "a", आ: "ā", इ: "i", ई: "ī", उ: "u", ऊ: "ū", ऋ: "ṛ", ॠ: "ṝ",
  ए: "e", ऐ: "ai", ओ: "o", औ: "au",
};
const SIGNS: Record<string, string> = {
  "ा": "ā", "ि": "i", "ी": "ī", "ु": "u", "ू": "ū", "ृ": "ṛ", "ॄ": "ṝ",
  "े": "e", "ै": "ai", "ो": "o", "ौ": "au",
};
const CONSONANTS: Record<string, string> = {
  क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "ṅ",
  च: "c", छ: "ch", ज: "j", झ: "jh", ञ: "ñ",
  ट: "ṭ", ठ: "ṭh", ड: "ḍ", ढ: "ḍh", ण: "ṇ",
  त: "t", थ: "th", द: "d", ध: "dh", न: "n",
  प: "p", फ: "ph", ब: "b", भ: "bh", म: "m",
  य: "y", र: "r", ल: "l", व: "v",
  श: "ś", ष: "ṣ", स: "s", ह: "h",
};
const VIRAMA = "्";

/** Romanise Devanagari in the scholarly IAST spelling: रामः → rāmaḥ */
export const toIast = (text: string): string => {
  const chars = [...text];
  let out = "";
  chars.forEach((ch, i) => {
    const next = chars[i + 1];
    if (CONSONANTS[ch]) {
      out += CONSONANTS[ch];
      if (next !== VIRAMA && !(next && SIGNS[next])) out += "a";
    } else if (VOWELS[ch]) out += VOWELS[ch];
    else if (SIGNS[ch]) out += SIGNS[ch];
    else if (ch === "ं") out += "ṃ";
    else if (ch === "ः") out += "ḥ";
    else if (ch === "ऽ") out += "’";
    else if (ch === "।") out += ".";
    else if (ch !== VIRAMA) out += ch;
  });
  return out.replace(/\s+([.!?,])/g, "$1");
};

/** Split a sentence into words, dropping punctuation. */
export const words = (text: string): string[] =>
  text.split(/[\s।!?,]+/).filter(Boolean);

/** वनं and वनम् are the same word; the course looks words up as वनम्. */
export const baseForm = (word: string): string =>
  word.endsWith("ं") ? `${word.slice(0, -1)}म्` : word;

/** Tidy the spaces the course files put before punctuation. */
export const tidy = (text: string): string =>
  text.replace(/\s+([।!?,])/g, "$1").trim();

/** The exact text a recording is filed under. */
export const spoken = (text: string): string => {
  const t = tidy(text);
  return /[।!?]$/.test(t) ? t : `${t}।`;
};

/** Short, stable file name for a recording. */
export const clipId = (text: string): string => {
  let a = 0x811c9dc5;
  let b = 0x1000193;
  for (const ch of spoken(text)) {
    const c = ch.codePointAt(0)!;
    a = Math.imul(a ^ c, 0x01000193) >>> 0;
    b = Math.imul(b ^ (c + 0x9e37), 0x85ebca6b) >>> 0;
  }
  return a.toString(16).padStart(8, "0") + b.toString(16).padStart(8, "0");
};
