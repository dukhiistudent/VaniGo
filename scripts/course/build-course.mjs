/**
 * Turns the readable course files in content/course into content/course.json.
 * Run with: pnpm course:build
 *
 * Line types: @section  # unit  > tip title  w word  s sentence  d drill
 *             c chat    t story title  l story line  q story question
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dir = new URL("../../content/course/", import.meta.url);
const errors = [];
const cells = (line, from) => line.slice(from).split("|").map((c) => c.trim());
const key = (w) => (w.endsWith("ं") ? w.slice(0, -1) + "म्" : w);
const tokens = (t) => t.split(/[\s।!?,]+/).filter(Boolean);

const glosses = {};
for (const pair of readFileSync(new URL("glosses.txt", dir), "utf8").split(/[|\n]/)) {
  if (!pair.trim()) continue;
  const [form, gloss] = pair.split("=");
  glosses[form.trim()] = gloss.trim();
}

const sections = [];
let unit;
let tipOpen = false;
let unitNumber = 0;

for (const file of readdirSync(dir).filter((f) => /^\d.*\.txt$/.test(f)).sort()) {
  readFileSync(new URL(file, dir), "utf8").split("\n").forEach((raw, i) => {
    const line = raw.trim();
    const at = `${file}:${i + 1}`;
    if (!line) return;
    const type = line.slice(0, 2);
    const need = (list, n) => list.length >= n || errors.push(`${at} needs ${n} cells`);

    if (line.startsWith("@section")) {
      const [id, sa, name, title, level] = cells(line, 8);
      sections.push({ id, sa, name, title, level, units: [] });
    } else if (type === "# ") {
      const [sa, title, description] = cells(line, 2);
      unitNumber += 1;
      unit = { n: unitNumber, id: `u${unitNumber}`, sa, title, description, tip: { title: "", body: [] }, words: [], sentences: [], drills: [], chats: [], story: { title: "", lines: [], questions: [] } };
      sections.at(-1).units.push(unit);
    } else if (type === "> ") {
      unit.tip.title = line.slice(2);
      tipOpen = true;
      return;
    } else if (type === "w ") {
      const [sa, en, icon = ""] = cells(line, 2);
      unit.words.push({ sa, en, icon });
    } else if (type === "s ") {
      const [sa, en, ...alt] = cells(line, 2);
      need([sa, en], 2);
      unit.sentences.push({ sa, en, alt });
    } else if (type === "d ") {
      const [text, en] = cells(line, 2);
      const m = text.match(/\[(.+?)\]/);
      if (!m) return errors.push(`${at} drill has no [options]`);
      const options = m[1].split("/");
      unit.drills.push({ before: text.slice(0, m.index).trim(), after: text.slice(m.index + m[0].length).trim(), options, en });
    } else if (type === "c ") {
      const c = cells(line, 2);
      need(c, 7);
      unit.chats.push({ who: c[0], sa: c[1], en: c[2], reply: c[3], replyEn: c[4], wrong: [c[5], c[6]] });
    } else if (type === "t ") {
      unit.story.title = line.slice(2);
    } else if (type === "l ") {
      const [who, sa, en] = cells(line, 2);
      need([who, sa, en].filter(Boolean), 3);
      unit.story.lines.push({ who, sa, en });
    } else if (type === "q ") {
      const [q, ...options] = cells(line, 2);
      need(options, 3);
      unit.story.questions.push({ after: unit.story.lines.length - 1, q, options });
    } else if (tipOpen) {
      unit.tip.body.push(line);
      return;
    } else errors.push(`${at} not understood: ${line}`);
    tipOpen = false;
  });
}

const units = sections.flatMap((s) => s.units);
for (const u of units) for (const w of u.words) glosses[w.sa] ??= w.en;
for (const u of units) {
  const texts = [
    ...u.sentences.map((s) => s.sa),
    ...u.drills.map((d) => `${d.before} ${d.options[0]} ${d.after}`),
    ...u.chats.flatMap((c) => [c.sa, c.reply]),
    ...u.story.lines.map((l) => l.sa),
  ];
  for (const t of texts) for (const w of tokens(t)) if (!glosses[key(w)]) errors.push(`${u.id}: no hint for ${w} (${t})`);
  if (u.words.length !== 12) errors.push(`${u.id}: ${u.words.length} words`);
  if (u.sentences.length < 14) errors.push(`${u.id}: ${u.sentences.length} sentences`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
writeFileSync(new URL("../course.json", dir), JSON.stringify({ sections, glosses }) + "\n");
console.log(`${sections.length} sections, ${units.length} units, ${units.reduce((n, u) => n + u.words.length, 0)} words, ${units.reduce((n, u) => n + u.sentences.length, 0)} sentences`);
