import { TocRailTick } from "@/components/toc-rail/toc-rail-tick";
import { cn } from "@/lib/utils";

const indent: Record<number, string> = {
  1: "pl-0",
  2: "pl-2.75",
  3: "pl-5.5",
};

export interface TocRailItemProps {
  text: string;
  level: number;
  active: boolean;
  hovered: boolean;
  onSelect: () => void;
}

export function TocRailItem({
  text,
  level,
  active,
  hovered,
  onSelect,
}: TocRailItemProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex h-3.5 shrink-0 cursor-pointer items-center outline-none",
        indent[level],
        hovered ? "gap-2.5" : "gap-0",
      )}
    >
      <TocRailTick level={level} active={active} hovered={hovered} />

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
