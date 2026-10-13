import { useEffect, useState } from "react";

const ACTIVE_OFFSET = 120;
const TOP_THRESHOLD = 40;

export function useReadingProgress(headingIds: string[], enabled: boolean) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    setProgress(0);
    setActiveId(null);
    if (!enabled) {
      return;
    }

    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);

      const elements = headingIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      let next = elements[0]?.id ?? null;
      if (window.scrollY >= TOP_THRESHOLD) {
        for (const el of elements) {
          if (el.getBoundingClientRect().top <= ACTIVE_OFFSET) {
            next = el.id;
          }
        }
      }
      setActiveId(next);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [headingIds, enabled]);

  return { progress, activeId };
}
