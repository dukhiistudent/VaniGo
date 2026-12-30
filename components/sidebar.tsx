"use client";

import { ClerkLoading, ClerkLoaded, UserButton } from "@clerk/nextjs";
import { BookOpen, ScrollText, ShoppingBag, Trophy, Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SidebarItem } from "./sidebar-item";

type SidebarProps = { className?: string };

export const Sidebar = ({ className }: SidebarProps) => (
  <aside className={cn("vanigo-sidebar", className)}>
    <Link href="/learn" prefetch className="vanigo-brand vanigo-sidebar-brand">
      <span className="vanigo-brand-mark">
        <Image src="/vanigo-mark.svg" alt="" height={26} width={26} />
      </span>
      <span className="vanigo-brand-copy">
        <strong>VaniGo</strong>
        <span>Words into worlds</span>
      </span>
    </Link>
    <p className="vanigo-nav-caption">Your journey</p>
    <nav className="vanigo-sidebar-nav" aria-label="Learning navigation">
      <SidebarItem label="The Journey" href="/learn" icon={BookOpen} />
      <SidebarItem label="Leaderboard" href="/leaderboard" icon={Trophy} />
      <SidebarItem label="Quests" href="/quests" icon={ScrollText} />
      <SidebarItem label="Treasury" href="/shop" icon={ShoppingBag} />
    </nav>
    <div className="vanigo-sidebar-note">
      <span className="note-mark">ॐ</span>
      <p>Listen closely. Learn with intention. Let every word carry the story forward.</p>
    </div>
    <div className="vanigo-sidebar-user">
      <ClerkLoading>
        <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
      </ClerkLoading>
      <ClerkLoaded>
        <UserButton appearance={{ elements: { userButtonPopoverCard: { pointerEvents: "initial" } } }} />
      </ClerkLoaded>
    </div>
  </aside>
);
