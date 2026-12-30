export type Letter = { ch: string; tip: string };

/** Devanagari letters with an English sound to compare them to. */
export const letterGroups: { id: string; title: string; note: string; letters: Letter[] }[] = [
  { id: "letters-1", title: "First vowels", note: "Short and long pairs. Hold the long one for twice as long.", letters: [
    { ch: "अ", tip: "a in about" }, { ch: "आ", tip: "a in father" }, { ch: "इ", tip: "i in sit" }, { ch: "ई", tip: "ee in see" }, { ch: "उ", tip: "u in put" }, { ch: "ऊ", tip: "oo in moon" } ] },
  { id: "letters-2", title: "More vowels", note: "ऋ is a quick, rolled ri.", letters: [
    { ch: "ऋ", tip: "ri in rig, rolled" }, { ch: "ए", tip: "ay in say" }, { ch: "ऐ", tip: "ai in aisle" }, { ch: "ओ", tip: "o in go" }, { ch: "औ", tip: "ow in cow" } ] },
  { id: "letters-3", title: "From the throat", note: "ख and घ come with a puff of breath.", letters: [
    { ch: "क", tip: "k in skip" }, { ch: "ख", tip: "k-h in backhand" }, { ch: "ग", tip: "g in go" }, { ch: "घ", tip: "g-h in doghouse" }, { ch: "ङ", tip: "ng in sing" } ] },
  { id: "letters-4", title: "From the palate", note: "Your tongue touches the roof of your mouth.", letters: [
    { ch: "च", tip: "ch in much" }, { ch: "छ", tip: "ch-h in hitchhike" }, { ch: "ज", tip: "j in jam" }, { ch: "झ", tip: "dge-h in hedgehog" }, { ch: "ञ", tip: "ny in canyon" } ] },
  { id: "letters-5", title: "Curled tongue", note: "Curl your tongue back so the tip touches the roof of your mouth.", letters: [
    { ch: "ट", tip: "t, tongue curled back" }, { ch: "ठ", tip: "t-h, tongue curled back" }, { ch: "ड", tip: "d, tongue curled back" }, { ch: "ढ", tip: "d-h, tongue curled back" }, { ch: "ण", tip: "n, tongue curled back" } ] },
  { id: "letters-6", title: "At the teeth", note: "Touch the back of your teeth with your tongue.", letters: [
    { ch: "त", tip: "t, tongue on the teeth" }, { ch: "थ", tip: "t-h, tongue on the teeth" }, { ch: "द", tip: "th in this" }, { ch: "ध", tip: "th-h, with breath" }, { ch: "न", tip: "n in no" } ] },
  { id: "letters-7", title: "From the lips", note: "Both lips meet.", letters: [
    { ch: "प", tip: "p in spin" }, { ch: "फ", tip: "p-h in uphill" }, { ch: "ब", tip: "b in bat" }, { ch: "भ", tip: "b-h in clubhouse" }, { ch: "म", tip: "m in me" } ] },
  { id: "letters-8", title: "Gliding sounds", note: "व is between v and w.", letters: [
    { ch: "य", tip: "y in yes" }, { ch: "र", tip: "r, lightly rolled" }, { ch: "ल", tip: "l in love" }, { ch: "व", tip: "v in very" } ] },
  { id: "letters-9", title: "Breathy sounds", note: "Sanskrit has three different s sounds.", letters: [
    { ch: "श", tip: "sh in she" }, { ch: "ष", tip: "sh, tongue curled back" }, { ch: "स", tip: "s in sun" }, { ch: "ह", tip: "h in hot" } ] },
];

export const allLetters = letterGroups.flatMap((g) => g.letters);

/** Vowel signs written around a consonant. "" keeps the built-in a. */
export const vowelSigns: { sign: string; vowel: string }[] = [
  { sign: "", vowel: "अ" }, { sign: "ा", vowel: "आ" }, { sign: "ि", vowel: "इ" }, { sign: "ी", vowel: "ई" }, { sign: "ु", vowel: "उ" }, { sign: "ू", vowel: "ऊ" }, { sign: "ृ", vowel: "ऋ" }, { sign: "े", vowel: "ए" }, { sign: "ै", vowel: "ऐ" }, { sign: "ो", vowel: "ओ" }, { sign: "ौ", vowel: "औ" },
];
