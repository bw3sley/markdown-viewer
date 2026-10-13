import { useCallback, useEffect, useState } from "react";
import {
  BODY_FONTS,
  CODE_FONTS,
  DEFAULT_SETTINGS,
  HEADING_FONTS,
} from "@/constants/settings";
import type { Settings } from "@/types/settings";

const STORAGE_KEY = "markdown-viewer:settings";

function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    // ignore unreadable storage
  }
  return DEFAULT_SETTINGS;
}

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
  const [settings, setSettings] = useState<Settings>(load);

  useEffect(() => {
    apply(settings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore unwritable storage
    }
  }, [settings]);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((current) => ({ ...current, ...patch }));
  }, []);

  return { settings, update };
}
