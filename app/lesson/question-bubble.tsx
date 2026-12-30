import Image from "next/image";
type QuestionBubbleProps = { question: string };
export const QuestionBubble = ({ question }: QuestionBubbleProps) => (
  <div className="mb-6 flex items-center gap-x-4">
    <Image src="/ramayana-mascot.svg" alt="VaniGo story guide" height={60} width={60} className="hidden lg:block" />
    <Image src="/ramayana-mascot.svg" alt="VaniGo story guide" height={43} width={43} className="block lg:hidden" />
    <div className="vanigo-mascot-bubble relative rounded-xl px-4 py-3 text-sm lg:text-base">{question}<div className="absolute -left-3 top-1/2 h-0 w-0 -translate-y-1/2 rotate-90 transform border-x-8 border-t-8 border-x-transparent border-t-[#fffdf8]" aria-hidden /></div>
  </div>
);
