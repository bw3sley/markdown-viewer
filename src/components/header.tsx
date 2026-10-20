import { FileInfo } from "@/components/file-info";
import { ReadingProgressBar } from "@/components/reading-progress-bar";
import { Toolbar } from "@/components/toolbar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Wordmark } from "@/components/wordmark";
import type { Settings } from "@/types/settings";

export interface HeaderProps {
  fileName: string | null;
  stats: { words: number; minutes: number };
  progress: number;
  settings: Settings;
  onSettingsChange: (patch: Partial<Settings>) => void;
  onOpenFile: () => void;
  onPrint: () => void;
}

export function Header({
  fileName,
  stats,
  progress,
  settings,
  onSettingsChange,
  onOpenFile,
  onPrint,
}: HeaderProps) {
  return (
    <TooltipProvider>
      <header className="sticky top-0 z-10 flex h-13 items-center justify-between border-border border-b bg-surface/80 px-5 backdrop-blur print:hidden">
        <div className="flex min-w-0 items-center gap-3">
          {fileName ? (
            <FileInfo
              fileName={fileName}
              stats={stats}
              onOpenFile={onOpenFile}
            />
          ) : (
            <Wordmark />
          )}
        </div>

        <Toolbar
          settings={settings}
          onSettingsChange={onSettingsChange}
          onOpenFile={onOpenFile}
          onPrint={onPrint}
        />

        <ReadingProgressBar progress={progress} visible={Boolean(fileName)} />
      </header>
    </TooltipProvider>
  );
}
