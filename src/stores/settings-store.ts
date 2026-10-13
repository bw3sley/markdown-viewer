import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { DEFAULT_SETTINGS } from "@/constants/settings";
import type { Settings } from "@/types/settings";

interface SettingsState {
  settings: Settings;
}

interface SettingsActions {
  update: (patch: Partial<Settings>) => void;
}

export const useSettingsStore = create<SettingsState & SettingsActions>()(
  persist(
    immer((set) => ({
      settings: DEFAULT_SETTINGS,
      update: (patch) =>
        set((state) => {
          Object.assign(state.settings, patch);
        }),
    })),
    {
      name: "markdown-viewer:settings",
      partialize: (state) => ({ settings: state.settings }),
      merge: (persisted, current) => ({
        ...current,
        settings: {
          ...current.settings,
          ...(persisted as Partial<SettingsState> | undefined)?.settings,
        },
      }),
    },
  ),
);
