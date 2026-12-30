import { Check } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

type CardProps = {
  title: string;
  id: number;
  imageSrc: string;
  onClick: (id: number) => void;
  disabled?: boolean;
  isActive?: boolean;
};

export const Card = ({
  title,
  id,
  imageSrc,
  onClick,
  disabled,
  isActive,
}: CardProps) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    onClick(id);
  };

  return (
    <div
      onClick={() => !disabled && onClick(id)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      className={cn(
        "vanigo-course-card flex h-full min-h-[217px] min-w-[200px] cursor-pointer flex-col items-center justify-between p-4 pb-6",
        disabled && "pointer-events-none opacity-50"
      )}
    >
      <div className="flex min-h-[24px] w-full items-center justify-end">
        {isActive && (
          <div className="grid h-7 w-7 place-items-center rounded-full bg-[#28533d] text-white">
            <Check className="h-4 w-4 stroke-[4]" />
          </div>
        )}
      </div>
      <Image
        src={imageSrc}
        alt={title}
        height={80}
        width={106}
        className="rounded-xl border border-[#e6dac5] object-cover drop-shadow-sm"
      />
      <p className="mt-3 text-center font-extrabold text-[#3a5944]">{title}</p>
      <span className="mt-1 text-[9px] font-extrabold uppercase tracking-[.14em] text-[#ad8245]">
        {isActive ? "Currently learning" : "Explore course"}
      </span>
    </div>
  );
};
