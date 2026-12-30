"use client";

import { useEffect } from "react";

import { UserButton } from "@clerk/nextjs";
import { Dumbbell, Languages, Map, ScrollText, Trophy } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "./scene";

const items = [
  { href: "/learn", label: "Journey", icon: Map },
  { href: "/letters", label: "Letters", icon: Languages },
  { href: "/practice", label: "Practice", icon: Dumbbell },
  { href: "/quests", label: "Quests", icon: ScrollText },
  { href: "/leaderboard", label: "Leaders", icon: Trophy },
];

export const Nav = () => {
  const at = usePathname();
  // Remember the time zone so streaks follow the learner's own midnight.
  useEffect(() => { document.cookie = `tz=${Intl.DateTimeFormat().resolvedOptions().timeZone}; path=/; max-age=31536000; samesite=lax`; }, []);
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/learn" className="brand"><Logo />VaniGo</Link>
      <ul>{items.map(({ href, label, icon: Icon }) => <li key={href}><Link href={href} className="nav-link" aria-current={at === href ? "page" : undefined}><Icon aria-hidden />{label}</Link></li>)}</ul>
      <div className="nav-user"><UserButton /></div>
    </nav>
  );
};
export const UserMenu = () => <UserButton />;
