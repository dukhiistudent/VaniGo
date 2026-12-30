import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
type UnitBannerProps = { title: string; description: string };
export const UnitBanner = ({ title, description }: UnitBannerProps) => (
  <section className="vanigo-kanda-banner flex w-full items-center justify-between gap-5">
    <div className="relative z-10 min-w-0"><span className="vanigo-kanda-eyebrow">A chapter in your journey</span><h3>{title}</h3><p>{description}</p></div>
    <Link href="/lesson" prefetch className="relative z-10 shrink-0"><Button size="lg" variant="secondary" className="vanigo-continue-button hidden border-b-2 xl:flex"><BookOpen className="mr-2 h-4 w-4" />Continue<ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
  </section>
);
