import { cn } from "@/lib/utils";

const tickWidth: Record<number, string> = {
  1: "w-5",
  2: "w-3.5",
  3: "w-2",
};

export interface TocRailTickProps {
  level: number;
  active: boolean;
  hovered: boolean;
}

export function TocRailTick({ level, active, hovered }: TocRailTickProps) {
  return (
    <span
      className={cn(
        "h-0.5 shrink-0 rounded-full transition-[background-color,opacity,width] duration-200",
        tickWidth[level],
        active ? "bg-accent opacity-100" : "bg-faint-foreground",
        !active && (hovered ? "opacity-85" : "opacity-60"),
      )}
    />
  );
}
