/**
 * Lists every Sanskrit line that still needs a recording, with who says it and
 * the exact file name the app looks for.
 *
 *   pnpm voices:script   writes scripts/voices/voice-script.json
 *   pnpm voices:sync     lists the clips in public/voice in content/voice.json
 */
import { readdirSync, statSync, writeFileSync } from "node:fs";

import { sections } from "../../lib/course";
import { allLetters } from "../../lib/letters";
import { clipId, spoken } from "../../lib/sanskrit";
import { voices } from "./cast";

const FOLDER = "public/voice";
const clips = readdirSync(FOLDER).filter((f) => /^[0-9a-f]{16}\.mp3$/.test(f) && statSync(`${FOLDER}/${f}`).size > 1000).map((f) => f.slice(0, 16)).sort();

type Line = { file: string; say: string; character: string; voice_id: string; unit: number; kind: string; meaning: string };
const lines = new Map<string, Line>();
const add = (text: string, who: string, unit: number, kind: string, meaning: string) => {
  const id = clipId(text);
  if (!lines.has(id)) lines.set(id, { file: `${id}.mp3`, say: spoken(text), character: who, voice_id: voices[who], unit, kind, meaning });
};

for (const l of allLetters) add(l.ch, "narrator", 0, "letter", l.tip);
for (const u of sections.flatMap((s) => s.units)) {
  for (const l of u.story.lines) add(l.sa, l.who === "n" ? "narrator" : l.who, u.n, "story", l.en);
  u.chats.forEach((c, i) => {
    add(c.sa, c.who, u.n, "chat", c.en);
    const reply = u.n === 8 && i === 2 ? "bharata" : u.n === 14 && i === 2 ? "sugriva" : c.who === "rama" ? "lakshmana" : "rama";
    add(c.reply, reply, u.n, "chat", c.replyEn);
  });
  for (const w of u.words) add(w.sa, "narrator", u.n, "word", w.en);
  u.sentences.forEach((s, i) => add(s.sa, i % 2 ? "teacher" : "narrator", u.n, "sentence", s.en));
  for (const d of u.drills) add(`${d.before} ${d.options[0]} ${d.after}`, "narrator", u.n, "sentence", d.en);
}

if (process.argv[2] === "sync") {
  writeFileSync("content/voice.json", JSON.stringify(clips));
  const known = clips.filter((c) => lines.has(c)).length;
  console.log(`${clips.length} clips listed. ${known} of ${lines.size} lesson lines have a voice.`);
  if (known < clips.length) console.log(`${clips.length - known} clips match no lesson line. Check their file names.`);
} else {
  const have = new Set(clips);
  const todo = [...lines.entries()].filter(([id]) => !have.has(id)).map(([, l]) => l);
  writeFileSync("scripts/voices/voice-script.json", `[\n${todo.map((l) => `  ${JSON.stringify(l)}`).join(",\n")}\n]\n`);
  const size = (list: Line[]) => list.reduce((n, l) => n + [...l.say].length, 0);
  console.log(`${todo.length} lines to record, ${size(todo)} characters.`);
  for (let n = 0; n <= 20; n++) console.log(n ? `unit ${n}` : "letters", todo.filter((l) => l.unit === n).length, size(todo.filter((l) => l.unit === n)));
}
