import { invoke } from "@tauri-apps/api/core";
import { getCurrentWebview } from "@tauri-apps/api/webview";
import { open } from "@tauri-apps/plugin-dialog";
import { useCallback, useEffect, useState } from "react";

const EXTENSIONS = ["md", "markdown", "mdown", "txt"];
const ACCEPT = EXTENSIONS.map((ext) => `.${ext}`).join(",");

export type OpenedFile = { name: string; content: string };

function isTauri() {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

function hasMarkdownExtension(name: string) {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return EXTENSIONS.includes(ext);
}

function basename(path: string) {
  return path.split(/[\/]/).pop() ?? path;
}

async function readPath(path: string): Promise<OpenedFile> {
  const content = await invoke<string>("read_markdown_file", { path });
  return { name: basename(path), content };
}

async function readBrowserFile(file: File): Promise<OpenedFile> {
  return { name: file.name, content: await file.text() };
}

function pickBrowserFile(): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ACCEPT;
    input.addEventListener("change", () => resolve(input.files?.[0] ?? null));
    input.addEventListener("cancel", () => resolve(null));
    input.click();
  });
}

export function useFileOpen() {
  const [file, setFile] = useState<OpenedFile | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const openFile = useCallback(async () => {
    try {
      if (isTauri()) {
        const selected = await open({
          multiple: false,
          filters: [{ name: "Markdown", extensions: EXTENSIONS }],
        });
        if (typeof selected === "string") setFile(await readPath(selected));
        return;
      }
      const picked = await pickBrowserFile();
      if (picked) setFile(await readBrowserFile(picked));
    } catch (error) {
      console.error("Failed to open file", error);
    }
  }, []);

  const loadSample = useCallback((content: string) => {
    setFile({ name: "sample.md", content });
  }, []);

  const clear = useCallback(() => setFile(null), []);

  useEffect(() => {
    let cancelled = false;

    async function load(read: () => Promise<OpenedFile>) {
      try {
        const next = await read();
        if (!cancelled) setFile(next);
      } catch (error) {
        console.error("Failed to load dropped file", error);
      }
    }

    if (isTauri()) {
      const unlisten = getCurrentWebview().onDragDropEvent((event) => {
        const payload = event.payload;
        if (payload.type === "enter" || payload.type === "over") {
          setDragOver(true);
        } else if (payload.type === "leave") {
          setDragOver(false);
        } else if (payload.type === "drop") {
          setDragOver(false);
          const path = payload.paths.find(hasMarkdownExtension);
          if (path) load(() => readPath(path));
        }
      });
      return () => {
        cancelled = true;
        unlisten.then((fn) => fn());
      };
    }

    let depth = 0;
    function onDragEnter(event: DragEvent) {
      event.preventDefault();
      depth += 1;
      setDragOver(true);
    }
    function onDragOver(event: DragEvent) {
      event.preventDefault();
    }
    function onDragLeave() {
      depth = Math.max(0, depth - 1);
      if (depth === 0) setDragOver(false);
    }
    function onDrop(event: DragEvent) {
      event.preventDefault();
      depth = 0;
      setDragOver(false);
      const dropped = Array.from(event.dataTransfer?.files ?? []).find((f) =>
        hasMarkdownExtension(f.name),
      );
      if (dropped) load(() => readBrowserFile(dropped));
    }

    window.addEventListener("dragenter", onDragEnter);
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      cancelled = true;
      window.removeEventListener("dragenter", onDragEnter);
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, []);

  return { file, dragOver, openFile, loadSample, clear };
}
