import Image from "next/image";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { QUESTS } from "@/constants";
type QuestsProps = { points: number };
export const Quests = ({ points }: QuestsProps) => (
  <section className="vanigo-panel">
    <div className="vanigo-panel-heading"><span>Daily sadhana</span><Link href="/quests" prefetch>View all</Link></div>
    <p className="vanigo-panel-muted">Small acts of practice add up.</p>
    <ul className="vanigo-quest-list">
      {QUESTS.map((quest) => {
        const progress = Math.min(100, (points / quest.value) * 100);
        return <li className="vanigo-quest-row" key={quest.title}><Image src="/points.svg" alt="" width={28} height={28} /><div className="min-w-0 flex-1"><p>{quest.title}</p><Progress value={progress} className="vanigo-progress-track h-2" /></div></li>;
      })}
    </ul>
  </section>
);
