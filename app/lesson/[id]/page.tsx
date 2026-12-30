import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";

import { companions } from "@/components/characters/cast";
import { Player } from "@/components/lesson/player";
import { getDone, getWeakWords } from "@/db/queries";
import { sections, startedUnits } from "@/lib/course";
import { isOpen } from "@/lib/lesson/access";
import { buildPlan } from "@/lib/lesson/generate";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connection();
  const done = await getDone();
  if (!isOpen(id, done)) redirect(id.startsWith("radio-") ? "/practice" : "/learn");

  const seed = crypto.getRandomValues(new Uint32Array(1))[0];
  const started = startedUnits(done);
  const plan = buildPlan(id, { started, weak: id === "practice-words" ? await getWeakWords() : [], seed });
  if (!plan) notFound();

  const unit = Number(id.match(/u(\d+)/)?.[1] ?? started.at(-1)!.n);
  const section = sections.find((s) => s.units.some((u) => u.n === unit)) ?? sections[0];
  const all = companions[section.id];
  const turn = seed % all.length;
  return <Player plan={plan} cast={[...all.slice(turn), ...all.slice(0, turn)]} field={section.id} />;
}
