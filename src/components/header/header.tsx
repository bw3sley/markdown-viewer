import { HeaderActions } from "@/components/header/header-actions";
import { HeaderBrand } from "@/components/header/header-brand";
import { HeaderFileInfo } from "@/components/header/header-file-info";
import { ReadingProgressBar } from "@/components/header/reading-progress-bar";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { Settings } from "@/types/settings";

export interface HeaderProps {
  fileName: string | null;
  wordCount: number;
  progress: number;
  settings: Settings;
  onSettingsChange: (patch: Partial<Settings>) => void;
  onOpenFile: () => void;
  onPrint: () => void;
}

export function Header({
  fileName,
  wordCount,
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
            <HeaderFileInfo
              fileName={fileName}
              wordCount={wordCount}
              onOpenFile={onOpenFile}
            />
          ) : (
            <HeaderBrand />
          )}
        </div>

        <HeaderActions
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
