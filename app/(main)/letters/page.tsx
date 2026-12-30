import { Check } from "lucide-react";
import Link from "next/link";

import { getDone } from "@/db/queries";
import { letterGroups } from "@/lib/letters";
import { toIast } from "@/lib/sanskrit";

export default async function LettersPage() {
  const done = await getDone();
  return (
    <main className="page">
      <h1>Letters</h1>
      <p className="lead">Learn to read Devanagari, the script Sanskrit is usually written in. Trace each letter and match it to its sound, in any order you like.</p>
      {letterGroups.map((g) => (
        <section key={g.id} className="letter-group">
          <header><div><h2>{g.title} {done.has(g.id) && <Check aria-label="Finished" size={20} style={{ display: "inline", color: "var(--leaf)" }} />}</h2><p>{g.note}</p></div><Link href={`/lesson/${g.id}`} prefetch={false} className={done.has(g.id) ? "btn btn-plain" : "btn btn-leaf"}>{done.has(g.id) ? "Again" : "Learn"}</Link></header>
          <div className="letters">{g.letters.map((l) => <div key={l.ch} className="letter" title={l.tip}><b lang="sa">{l.ch}</b><span>{toIast(l.ch)}</span></div>)}</div>
        </section>
      ))}
    </main>
  );
}
