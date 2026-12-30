import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";

import { Character } from "@/components/characters/character";
import { Logo, Scene } from "@/components/scene";
import { links } from "@/config";

export default function WelcomePage() {
  return (
    <>
      <div className="welcome" data-field="bala">
        <header className="welcome-top"><span className="brand"><Logo />VaniGo</span><Show when="signed-out"><SignInButton mode="modal"><button type="button" className="btn btn-plain">Log in</button></SignInButton></Show></header>
        <main className="welcome-hero">
          <h1>Learn Sanskrit by living the Ramayana</h1>
          <p>Walk with Rama, Sita and Hanuman from Ayodhya to Lanka and home again, learning the language one short lesson at a time.</p>
          <div className="welcome-actions">
            <Show when="signed-in"><Link href="/learn" className="btn btn-red">Continue your journey</Link></Show>
            <Show when="signed-out"><SignUpButton mode="modal" forceRedirectUrl="/learn"><button type="button" className="btn btn-red">Start learning</button></SignUpButton></Show>
          </div>
        </main>
        <div className="welcome-stage kanda" data-field="bala"><Scene id="bala" className="welcome-scene" /><div className="welcome-cast"><Character id="guru" className="hide-small" /><Character id="lakshmana" className="hide-small" /><Character id="rama" /><Character id="sita" /><Character id="hanuman" /><Character id="jatayu" className="hide-small" /></div></div>
      </div>
      <section className="welcome-more">
        <div className="welcome-row"><div><h2>Start from zero</h2><p>You don’t need to know the script. Every word shows its English spelling, and tapping it shows what it means.</p></div><div className="art" style={{ "--c": "#cdeccd" } as React.CSSProperties}><Character id="shabari" size={150} /><div className="demo" style={{ alignSelf: "center" }}><div style={{ background: "#fff", borderRadius: 16, padding: "12px 18px", fontSize: 26, fontWeight: 600 }}><span lang="sa">फलं मधुरम् अस्ति।</span><br /><small style={{ fontSize: 18, fontWeight: 500 }}>phalaṃ madhuram asti</small></div></div></div></div>
        <div className="welcome-row"><div className="art" style={{ "--c": "#ffd0c2" } as React.CSSProperties}><Character id="ravana" size={190} mood="talk" /><Character id="hanuman" size={150} mood="happy" /></div><div><h2>Finish by reading the real thing</h2><p>Twenty units take you from your first word to stories, conversations and a line from Vālmīki’s own Rāmāyaṇa.</p></div></div>
      </section>
      <footer className="foot"><span>VaniGo, Sanskrit through the Ramayana</span><span><Link href={links.sourceCode}>Source code</Link>. Some audio by <a href="https://elevenlabs.io">ElevenLabs</a>.</span></footer>
    </>
  );
}
