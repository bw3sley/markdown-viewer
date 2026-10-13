import { useState } from "react";
import { HeadingItem } from "@/components/heading-item";
import { cn } from "@/lib/utils";
import type { MarkdownHeading } from "@/utils/extract-headings";

export interface TocRailProps {
  headings: MarkdownHeading[];
  activeId: string | null;
}

const SCROLL_OFFSET = 88;

function scrollToHeading(id: string) {
  const el = document.getElementById(id);
  if (!el) {
    return;
  }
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

  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Table of contents"
      data-testid="toc-rail"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "fixed top-1/2 right-5 z-0 flex max-h-2/3 -translate-y-1/2 flex-col rounded-xl border border-transparent px-4 py-3.5 transition-[background-color,box-shadow,border-color] duration-200 print:hidden",
        hovered
          ? "gap-2 overflow-y-auto border-border bg-surface shadow-xl"
          : "gap-1 overflow-hidden",
      )}
    >
      {items.map((item) => (
        <HeadingItem
          key={item.id}
          text={item.text}
          level={item.level}
          active={item.id === activeId}
          hovered={hovered}
          onSelect={() => {
            scrollToHeading(item.id);
            setHovered(false);
          }}
        />
      ))}
    </nav>
  );
}
