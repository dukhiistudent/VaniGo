import { InfinityIcon, X } from "lucide-react";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { useExitModal } from "@/store/use-exit-modal";
type HeaderProps = { hearts: number; percentage: number; hasActiveSubscription: boolean };
export const Header = ({ hearts, percentage, hasActiveSubscription }: HeaderProps) => {
  const { open } = useExitModal();
  return (
    <header className="vanigo-lesson-header mx-auto flex w-full max-w-[1140px] items-center justify-between gap-x-7 px-6 lg:px-10">
      <button type="button" onClick={open} aria-label="Exit lesson" className="rounded-full p-2 transition hover:bg-[#eee5d6]"><X className="cursor-pointer text-slate-500 transition hover:opacity-75" /></button>
      <div className="flex-1"><Progress value={percentage} className="vanigo-progress-track h-3" /></div>
      <div className="flex items-center font-extrabold text-[#b85e4e]"><Image src="/heart.svg" height={25} width={25} alt="Heart" className="mr-2" />{hasActiveSubscription ? <InfinityIcon className="h-6 w-6 shrink-0 stroke-[3]" /> : hearts}</div>
    </header>
  );
};
