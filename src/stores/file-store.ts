import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { OpenedFile } from "@/types/file";

interface FileState {
  file: OpenedFile | null;
}

interface FileActions {
  setFile: (file: OpenedFile) => void;
  loadSample: (content: string) => void;
  clear: () => void;
}

const initialState: FileState = {
  file: null,
};

export const useFileStore = create<FileState & FileActions>()(
  immer((set) => ({
    ...initialState,
    setFile: (file) =>
      set((state) => {
        state.file = file;
      }),
    loadSample: (content) =>
      set((state) => {
        state.file = { name: "sample.md", content };
      }),
    clear: () => set(() => ({ ...initialState })),
  })),
);
