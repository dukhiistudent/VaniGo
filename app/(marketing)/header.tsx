"use client";
import { useState } from "react";
import { ClerkLoaded, ClerkLoading, Show, SignInButton, UserButton } from "@clerk/nextjs";
import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Banner from "@/components/banner";
import { Button } from "@/components/ui/button";
import { links } from "@/config";

export const Header = () => {
  const [hideBanner, setHideBanner] = useState(true);
  return (
    <>
      <Banner hide={hideBanner} setHide={setHideBanner} />
      <header className={`vanigo-marketing-header ${!hideBanner ? "has-announcement" : ""}`}>
        <div className="vanigo-header-inner">
          <Link href="/" prefetch className="vanigo-brand">
            <span className="vanigo-brand-mark"><Image src="/vanigo-mark.svg" alt="" height={27} width={27} /></span>
            <span className="vanigo-brand-copy"><strong>VaniGo</strong><span>Words into worlds</span></span>
          </Link>
          <nav className="vanigo-header-links" aria-label="Main navigation">
            <Link href="#journey">The journey</Link><Link href="#method">How it works</Link><Link href={links.sourceCode} target="_blank" rel="noreferrer noopener">Open source</Link>
          </nav>
          <div className="vanigo-header-actions">
            <ClerkLoading><Loader className="h-5 w-5 animate-spin text-muted-foreground" /></ClerkLoading>
            <ClerkLoaded><Show when="signed-in"><UserButton /></Show><Show when="signed-out"><SignInButton mode="modal"><Button size="sm" variant="ghost" className="vanigo-login-button">Log in</Button></SignInButton></Show></ClerkLoaded>
          </div>
        </div>
      </header>
    </>
  );
};
