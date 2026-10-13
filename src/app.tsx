import { DragOverlay } from "@/components/drag-overlay";
import { EmptyState } from "@/components/empty-state";
import { Header } from "@/components/header/header";
import { MarkdownProse } from "@/components/markdown-prose";
import { TocRail } from "@/components/toc-rail/toc-rail";
import { SAMPLE_MARKDOWN } from "@/constants/sample";
import { useFileOpen } from "@/hooks/use-file-open";
import { useReadingProgress } from "@/hooks/use-reading-progress";
import { useSettings } from "@/hooks/use-settings";
import { countWords, extractHeadings } from "@/lib/markdown";
import { printDocument } from "@/lib/print";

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

  const headings = file ? extractHeadings(file.content) : [];
  const { progress, activeId } = useReadingProgress(
    headings.map((heading) => heading.id),
    file !== null,
  );

  return (
    <div {...getRootProps({ className: "flex min-h-screen flex-col" })}>
      <input {...getInputProps()} />

      <Header
        fileName={file?.name ?? null}
        wordCount={file ? countWords(file.content) : 0}
        progress={progress}
        settings={settings}
        onSettingsChange={update}
        onOpenFile={openFile}
        onPrint={printDocument}
      />

      <main className="relative flex flex-1">
        {file ? (
          <MarkdownProse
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
