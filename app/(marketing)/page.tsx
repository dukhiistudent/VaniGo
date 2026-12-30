import { ClerkLoaded, ClerkLoading, SignInButton, SignUpButton, Show } from "@clerk/nextjs";
import { ArrowRight, BookOpen, Headphones, Loader, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function MarketingPage() {
  return (
    <div className="w-full">
      <section className="vanigo-hero-shell" id="journey">
        <div className="vanigo-hero-grid">
          <div className="vanigo-hero-copy">
            <div className="vanigo-hero-kicker"><span className="vanigo-kicker-dot" />A Sanskrit journey through the Ramayana</div>
            <h1 className="vanigo-hero-title">Learn Sanskrit.<br /><em>Live the story.</em></h1>
            <p className="vanigo-hero-copy-text">Travel through the world of the Ramayana, meet its unforgettable characters, and learn Sanskrit one useful word and sentence at a time.</p>
            <div className="vanigo-hero-actions">
              <ClerkLoading><Loader className="h-5 w-5 animate-spin text-muted-foreground" /></ClerkLoading>
              <ClerkLoaded>
                <Show when="signed-in">
                  <Button size="lg" variant="secondary" className="vanigo-hero-primary" asChild><Link href="/learn" prefetch>Continue your journey <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                </Show>
                <Show when="signed-out">
                  <SignUpButton mode="modal"><Button size="lg" variant="secondary" className="vanigo-hero-primary">Begin the journey <ArrowRight className="ml-2 h-4 w-4" /></Button></SignUpButton>
                  <SignInButton mode="modal"><Button size="lg" variant="ghost" className="vanigo-hero-secondary">I already have an account</Button></SignInButton>
                </Show>
              </ClerkLoaded>
            </div>
            <div className="vanigo-hero-proof">
              <span><i className="vanigo-proof-dot" />Made for English speakers</span>
              <span><i className="vanigo-proof-dot" />Short interactive lessons</span>
              <span><i className="vanigo-proof-dot" />Story-first learning</span>
            </div>
          </div>
          <div className="vanigo-hero-art-wrap">
            <div className="vanigo-art-label">Your first chapter<strong>Bāla Kāṇḍa</strong></div>
            <div className="vanigo-hero-art"><Image src="/ramayana-hero.svg" alt="Illustrated Ramayana forest journey with Rama, Sita and Lakshmana" fill priority sizes="(max-width: 767px) 90vw, 52vw" /></div>
            <div className="vanigo-art-note">“A story remembered becomes a language lived.”<strong>Listen · Learn · Continue</strong></div>
          </div>
        </div>
        <div className="vanigo-hero-ribbon" id="method">
          <div className="vanigo-ribbon-item"><span className="vanigo-ribbon-icon"><BookOpen size={18} /></span><div><strong>Learn in context</strong><small>Words introduced through story moments</small></div></div>
          <div className="vanigo-ribbon-item"><span className="vanigo-ribbon-icon"><Headphones size={18} /></span><div><strong>Hear the language</strong><small>Build familiarity with Sanskrit sounds</small></div></div>
          <div className="vanigo-ribbon-item"><span className="vanigo-ribbon-icon"><Sparkles size={18} /></span><div><strong>Make steady progress</strong><small>Small lessons, meaningful practice</small></div></div>
        </div>
      </section>
    </div>
  );
}
