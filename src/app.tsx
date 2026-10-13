import { useLayoutEffect, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { useReactToPrint } from "react-to-print";
import { readingTime } from "reading-time-estimator";
import { DragOverlay } from "@/components/drag-overlay";
import { EmptyState } from "@/components/empty-state";
import { Header } from "@/components/header";
import { MarkdownProse } from "@/components/markdown-prose";
import { TocRail } from "@/components/toc-rail";
import { MARKDOWN_ACCEPT } from "@/constants/markdown-accept";
import { SAMPLE_MARKDOWN } from "@/constants/sample";
import { useReadingProgress } from "@/hooks/use-reading-progress";
import { useFileStore } from "@/stores/file-store";
import { useSettingsStore } from "@/stores/settings-store";
import { extractHeadings } from "@/utils/extract-headings";

export function App() {
  const { settings, update } = useSettingsStore();
  const { file, setFile, loadSample } = useFileStore();

  useLayoutEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      settings.theme === "dark",
    );
  }, [settings.theme]);

  async function handleDropAccepted(files: File[]) {
    const [first] = files;

    if (!first) {
      return;
    }

    setFile({ name: first.name, content: await first.text() });
  }

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: MARKDOWN_ACCEPT,
    multiple: false,
    noClick: true,
    noKeyboard: true,
    onDropAccepted: handleDropAccepted,
  });

  const proseRef = useRef<HTMLElement>(null);
  const print = useReactToPrint({
    contentRef: proseRef,
    documentTitle: file?.name.replace(/\.[^.]+$/, "") ?? "Markdown Viewer",
  });

  const headings = file ? extractHeadings(file.content) : [];
  const { words, minutes } = readingTime(file?.content ?? "");
  const { progress, activeId } = useReadingProgress(
    headings.map((heading) => heading.id),
    file !== null,
  );

  function handlePrint() {
    if (!file) {
      return;
    }

    print();
  }

  return (
    <div {...getRootProps({ className: "flex min-h-screen flex-col" })}>
      <input {...getInputProps()} />

      <Header
        fileName={file?.name ?? null}
        stats={{ words, minutes: Math.max(1, Math.round(minutes)) }}
        progress={progress}
        settings={settings}
        onSettingsChange={update}
        onOpenFile={open}
        onPrint={handlePrint}
      />

      <main className="relative flex flex-1">
        {file ? (
          <MarkdownProse
            ref={proseRef}
            content={file.content}
            settings={settings}
          />
        ) : (
          <EmptyState
            onOpenFile={open}
            onLoadSample={() => loadSample(SAMPLE_MARKDOWN)}
          />
        )}

        <TocRail headings={headings} activeId={activeId} />
      </main>

      <DragOverlay visible={isDragActive} />
    </div>
  );
}
