import { useState } from "react";
import type { MarkdownHeading } from "@/lib/markdown";
import { cn } from "@/lib/utils";

export interface TocRailProps {
  headings: MarkdownHeading[];
  activeId: string | null;
}

const SCROLL_OFFSET = 88;

const tickWidth: Record<number, string> = {
  1: "w-5",
  2: "w-3.5",
  3: "w-2",
};

const indent: Record<number, string> = {
  1: "pl-0",
  2: "pl-2.75",
  3: "pl-5.5",
};

function scrollToHeading(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({
    top: Math.max(
      window.scrollY + el.getBoundingClientRect().top - SCROLL_OFFSET,
      0,
    ),
    behavior: "smooth",
  });
}

export function TocRail({ headings, activeId }: TocRailProps) {
  const [hovered, setHovered] = useState(false);
  const items = headings.filter((h) => h.level <= 3);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      data-testid="toc-rail"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "fixed top-1/2 right-5 z-0 flex max-h-2/3 -translate-y-1/2 flex-col gap-2 rounded-xl border border-transparent px-4 py-3.5 transition-[background-color,box-shadow,border-color] duration-200 print:hidden",
        hovered
          ? "overflow-y-auto border-border bg-surface shadow-xl"
          : "overflow-hidden",
      )}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              scrollToHeading(item.id);
              setHovered(false);
            }}
            className={cn(
              "flex h-3.5 shrink-0 cursor-pointer items-center outline-none",
              indent[item.level],
              hovered ? "gap-2.5" : "gap-0",
            )}
          >
            <span
              className={cn(
                "h-0.5 shrink-0 rounded-full transition-[background-color,opacity,width] duration-200",
                tickWidth[item.level],
                active ? "bg-accent opacity-100" : "bg-faint-foreground",
                !active && (hovered ? "opacity-85" : "opacity-60"),
              )}
            />
            <span
              className={cn(
                "overflow-hidden whitespace-nowrap text-left text-xs transition-[max-width,opacity] duration-300",
                active
                  ? "font-semibold text-heading"
                  : "font-normal text-muted-foreground",
                hovered ? "max-w-56 opacity-100" : "max-w-0 opacity-0",
              )}
            >
              {item.text}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
