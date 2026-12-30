"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";

import { Turtle, Volume2 } from "lucide-react";

import { canSay, say } from "@/lib/audio";
import { glosses } from "@/lib/course";
import { baseForm, tidy, toIast } from "@/lib/sanskrit";
import { cn } from "@/lib/utils";

export const RomanContext = createContext(true);
export const useRoman = () => useContext(RomanContext);

const watchVoices = (done: () => void) => {
  if (typeof speechSynthesis === "undefined") return () => undefined;
  speechSynthesis.addEventListener("voiceschanged", done);
  return () => speechSynthesis.removeEventListener("voiceschanged", done);
};
export const useCanSay = (text: string) => useSyncExternalStore(watchVoices, () => canSay(text), () => false);

export const SayButton = ({ text, slow, big, className, onSpeak }: { text: string; slow?: boolean; big?: boolean; className?: string; onSpeak?: (speaking: boolean) => void }) => {
  const able = useCanSay(text);
  if (!able) return null;
  const Icon = slow ? Turtle : Volume2;
  return (
    <button
      type="button"
      className={cn("say", big && "say-big", className)}
      aria-label={slow ? "Play slowly" : "Play"}
      onClick={(e) => { e.stopPropagation(); onSpeak?.(true); void say(text, slow).then(() => onSpeak?.(false)); }}
    >
      <Icon aria-hidden />
    </button>
  );
};

/** Sanskrit text with its romanised spelling, and a meaning under each tap. */
export const Sanskrit = ({ text, hints = true, size = "md", className }: { text: string; hints?: boolean; size?: "md" | "lg" | "xl"; className?: string }) => {
  const roman = useRoman();
  const [open, setOpen] = useState<number | null>(null);
  const parts = tidy(text).split(/\s+/);

  useEffect(() => {
    if (open === null) return;
    const close = () => setOpen(null);
    const t = window.setTimeout(() => window.addEventListener("click", close, { once: true }), 0);
    return () => { window.clearTimeout(t); window.removeEventListener("click", close); };
  }, [open]);

  return (
    <span className={cn("sa-line", `sa-${size}`, className)} lang="sa">
      {parts.map((part, i) => {
        const word = part.replace(/[।!?,]/g, "");
        const mark = part.slice(word.length);
        const gloss = hints ? glosses[baseForm(word)] : undefined;
        const inner = (<><span className="sa-text">{word}{mark}</span>{roman && <span className="sa-roman">{toIast(part)}</span>}</>);
        return gloss ? (
          <button key={i} type="button" className="sa-word sa-hint" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {inner}
            {open === i && <span className="sa-gloss" lang="en" role="status">{gloss}</span>}
          </button>
        ) : <span key={i} className="sa-word">{inner}</span>;
      })}
    </span>
  );
};
