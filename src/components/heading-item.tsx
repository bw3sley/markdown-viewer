import { Tick } from "@/components/tick";
import { cn } from "@/lib/utils";

const indent: Record<number, string> = {
  1: "pl-0",
  2: "pl-2.75",
  3: "pl-5.5",
};

export interface HeadingItemProps {
  text: string;
  level: number;
  active: boolean;
  hovered: boolean;
  onSelect: () => void;
}

export function HeadingItem({
  text,
  level,
  active,
  hovered,
  onSelect,
}: HeadingItemProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex shrink-0 cursor-pointer items-center outline-none",
        hovered ? ["h-3.5 gap-2.5", indent[level]] : "h-2 justify-end",
      )}
    >
      <Tick level={level} active={active} hovered={hovered} />

      <span
        className={cn(
          "overflow-hidden whitespace-nowrap text-left text-xs transition-[max-width,opacity] duration-300",
          active
            ? "font-semibold text-heading"
            : "font-normal text-muted-foreground",
          hovered ? "max-w-56 opacity-100" : "max-w-0 opacity-0",
        )}
      >
        {text}
      </span>
    </button>
  );
}
