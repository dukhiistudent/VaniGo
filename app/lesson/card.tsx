import { useCallback } from "react";
import Image from "next/image";
import { useAudio, useKey } from "react-use";
import { challenges } from "@/db/schema";
import { cn } from "@/lib/utils";
type CardProps = { id: number; text: string; imageSrc: string | null; audioSrc: string | null; shortcut: string; selected?: boolean; onClick: () => void; status?: "correct" | "wrong" | "none"; disabled?: boolean; type: (typeof challenges.$inferSelect)["type"] };
export const Card = ({ text, imageSrc, audioSrc, shortcut, selected, onClick, status, disabled, type }: CardProps) => {
  const [audio, _, controls] = useAudio({ src: audioSrc || "" });
  const handleClick = useCallback(() => { if (disabled) return; void controls.play(); onClick(); }, [disabled, onClick, controls]);
  useKey(shortcut, handleClick, {}, [handleClick]);
  return (
    <div onClick={handleClick} className={cn("vanigo-answer-card h-full cursor-pointer p-4 lg:p-6", selected && "vanigo-answer-selected", selected && status === "correct" && "vanigo-answer-correct", selected && status === "wrong" && "vanigo-answer-wrong", disabled && "pointer-events-none", type === "ASSIST" && "w-full lg:p-4")}>
      {audio}
      {imageSrc && <div className="relative mb-4 aspect-square max-h-[80px] w-full lg:max-h-[150px]"><Image src={imageSrc} fill alt={text} /></div>}
      <div className={cn("flex items-center justify-between", type === "ASSIST" && "flex-row-reverse")}>
        {type === "ASSIST" && <div aria-hidden />}
        <p className="text-sm text-[#53685a] lg:text-base">{text}</p>
        <div className="flex h-[22px] w-[22px] items-center justify-center rounded-lg border border-[#d9cbb5] text-xs font-bold text-[#8d8b7c] lg:h-[30px] lg:w-[30px] lg:text-[15px]">{shortcut}</div>
      </div>
    </div>
  );
};
