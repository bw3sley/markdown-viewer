import { useEffect } from "react";
import { useLocalStorage } from "usehooks-ts";
import {
  BODY_FONTS,
  CODE_FONTS,
  DEFAULT_SETTINGS,
  HEADING_FONTS,
} from "@/constants/settings";
import type { Settings } from "@/types/settings";

const STORAGE_KEY = "markdown-viewer:settings";

function stack(list: { value: string; stack: string }[], value: string) {
  return list.find((font) => font.value === value)?.stack ?? list[0].stack;
}

function apply(settings: Settings) {
  const root = document.documentElement;
  root.classList.toggle("dark", settings.theme === "dark");
  if (settings.accent) {
    root.style.setProperty("--accent", settings.accent);
    root.style.setProperty(
      "--accent-soft",
      `color-mix(in oklab, ${settings.accent} 30%, transparent)`,
    );
  } else {
    root.style.removeProperty("--accent");
    root.style.removeProperty("--accent-soft");
  }
  root.style.setProperty("--reader-body", stack(BODY_FONTS, settings.fontBody));
  root.style.setProperty(
    "--reader-heading",
    stack(HEADING_FONTS, settings.fontHeading),
  );
  root.style.setProperty("--reader-code", stack(CODE_FONTS, settings.fontCode));
}

export function useSettings() {
  const [stored, setStored] = useLocalStorage<Partial<Settings>>(
    STORAGE_KEY,
    DEFAULT_SETTINGS,
  );
  const settings: Settings = { ...DEFAULT_SETTINGS, ...stored };

  useEffect(() => {
    apply({ ...DEFAULT_SETTINGS, ...stored });
  }, [stored]);

  function update(patch: Partial<Settings>) {
    setStored((current) => ({ ...DEFAULT_SETTINGS, ...current, ...patch }));
  }

  return { settings, update };
}
