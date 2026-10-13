import { useState } from "react";
import { useDropzone } from "react-dropzone";

export type OpenedFile = { name: string; content: string };

const ACCEPT = {
  "text/markdown": [".md", ".markdown", ".mdown"],
  "text/plain": [".txt", ".md", ".markdown", ".mdown"],
};

export function useFileOpen() {
  const [file, setFile] = useState<OpenedFile | null>(null);

  async function onDropAccepted(files: File[]) {
    const [first] = files;
    if (!first) {
      return;
    }
    try {
      setFile({ name: first.name, content: await first.text() });
    } catch {
      // ignore unreadable files
    }
  }

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: ACCEPT,
    multiple: false,
    noClick: true,
    noKeyboard: true,
    onDropAccepted,
  });

  function loadSample(content: string) {
    setFile({ name: "sample.md", content });
  }

  function clear() {
    setFile(null);
  }

  return {
    file,
    isDragActive,
    openFile: open,
    getRootProps,
    getInputProps,
    loadSample,
    clear,
  };
}
