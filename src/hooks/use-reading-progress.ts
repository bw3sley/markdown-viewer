import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";

const ACTIVE_OFFSET = 120;
const TOP_THRESHOLD = 40;

function findActiveId(headingIds: string[], scrollY: number) {
  const elements = headingIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);
  let active = elements[0]?.id ?? null;

  if (scrollY < TOP_THRESHOLD) {
    return active;
  }
  
  for (const el of elements) {
    if (el.getBoundingClientRect().top <= ACTIVE_OFFSET) {
      active = el.id;
    }
  }
  return active;
}

function clamp(value: number) {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}

export function useReadingProgress(headingIds: string[], enabled: boolean) {
  const { scrollY, scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setProgress(clamp(value));
  });

  useMotionValueEvent(scrollY, "change", (value) => {
    setActiveId(findActiveId(headingIds, value));
  });

  useEffect(() => {
    setProgress(clamp(scrollYProgress.get()));
    setActiveId(findActiveId(headingIds, scrollY.get()));
  }, [headingIds, scrollY, scrollYProgress]);

  return enabled ? { progress, activeId } : { progress: 0, activeId: null };
}
