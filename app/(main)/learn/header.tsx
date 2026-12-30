import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
type HeaderProps = { title: string };
export const Header = ({ title }: HeaderProps) => (
  <div className="vanigo-learning-header mb-5">
    <Link href="/courses" prefetch aria-label="Choose a course"><Button size="sm" variant="ghost" className="text-[#8d806a]"><ArrowLeft className="h-5 w-5 stroke-2" /></Button></Link>
    <div className="flex-1 px-3"><h1>{title}</h1><p>Continue the epic, one Sanskrit word at a time</p></div>
    <span className="hidden rounded-full border border-[#e5d7bf] bg-[#fffaf0] px-3 py-1 text-[9px] font-extrabold uppercase tracking-[.14em] text-[#a87532] sm:inline-flex">Your story path</span>
  </div>
);
