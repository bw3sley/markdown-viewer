import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { readingTime } from "reading-time-estimator";
import { DragOverlay } from "@/components/drag-overlay";
import { EmptyState } from "@/components/empty-state";
import { Header } from "@/components/header";
import { MarkdownProse } from "@/components/markdown-prose";
import { TocRail } from "@/components/toc-rail";
import { SAMPLE_MARKDOWN } from "@/constants/sample";
import { useFileOpen } from "@/hooks/use-file-open";
import { useReadingProgress } from "@/hooks/use-reading-progress";
import { useSettings } from "@/hooks/use-settings";
import { extractHeadings } from "@/utils/extract-headings";

export function App() {
  const { settings, update } = useSettings();
  const {
    file,
    isDragActive,
    openFile,
    getRootProps,
    getInputProps,
    loadSample,
  } = useFileOpen();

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
        onOpenFile={openFile}
        onPrint={handlePrint}
      />

      <main className="relative flex flex-1">
        {file ? (
          <MarkdownProse
            ref={proseRef}
            content={file.content}
            fontSize={settings.fontSize}
            measure={settings.measure}
          />
        ) : (
          <EmptyState
            onOpenFile={openFile}
            onLoadSample={() => loadSample(SAMPLE_MARKDOWN)}
          />
        )}

        <TocRail headings={headings} activeId={activeId} />
      </main>

      <DragOverlay visible={isDragActive} />
    </div>
  );
}
