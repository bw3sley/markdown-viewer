import { File, Moon, SlidersHorizontal, Sun, Upload } from "lucide-react";
import { useState } from "react";
import { FontSizeStepper } from "@/components/font-size-stepper";
import { SettingsPanel } from "@/components/settings-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import {
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { FONT_SIZE_MAX, FONT_SIZE_MIN } from "@/constants/settings";
import { cn } from "@/lib/utils";
import type { Settings } from "@/types/settings";

const WORDS_PER_MINUTE = 220;

export interface TopBarProps {
  fileName: string | null;
  wordCount: number;
  progress: number;
  settings: Settings;
  onSettingsChange: (patch: Partial<Settings>) => void;
  onOpenFile: () => void;
  onPrint: () => void;
}

export function TopBar({
  fileName,
  wordCount,
  progress,
  settings,
  onSettingsChange,
  onOpenFile,
  onPrint,
}: TopBarProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const readingMinutes = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
  const isDark = settings.theme === "dark";

  function handleOpenFile() {
    setSettingsOpen(false);
    onOpenFile();
  }

  function handlePrint() {
    setSettingsOpen(false);
    onPrint();
  }

  return (
    <TooltipProvider>
      <header className="sticky top-0 z-10 flex h-13 items-center justify-between border-border border-b bg-surface/80 px-5 backdrop-blur print:hidden">
        <div className="flex min-w-0 items-center gap-3">
          {fileName ? (
            <>
              <File className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate font-code text-heading text-xs">
                {fileName}
              </span>
              <Badge className="shrink-0">
                {wordCount.toLocaleString()} words ·{" "}
                {readingMinutes.toLocaleString()} min
              </Badge>
              <Button
                className="shrink-0"
                onClick={onOpenFile}
                data-testid="open-file-button"
              >
                <Upload />
                Open
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-sm bg-accent" />
              <span className="font-semibold text-heading text-sm">
                Markdown Viewer
              </span>
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <FontSizeStepper
            value={settings.fontSize}
            min={FONT_SIZE_MIN}
            max={FONT_SIZE_MAX}
            onChange={(fontSize) => onSettingsChange({ fontSize })}
          />
          <TooltipRoot>
            <TooltipTrigger asChild>
              <Button
                size="lg"
                aria-label="Toggle theme"
                data-testid="theme-toggle"
                onClick={() =>
                  onSettingsChange({ theme: isDark ? "light" : "dark" })
                }
              >
                {isDark ? <Sun /> : <Moon />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>Toggle theme</TooltipContent>
          </TooltipRoot>
          <PopoverRoot open={settingsOpen} onOpenChange={setSettingsOpen}>
            <TooltipRoot>
              <TooltipTrigger asChild>
                <PopoverTrigger asChild>
                  <Button
                    size="lg"
                    aria-label="Settings"
                    data-testid="settings-button"
                  >
                    <SlidersHorizontal />
                  </Button>
                </PopoverTrigger>
              </TooltipTrigger>
              <TooltipContent>Settings</TooltipContent>
            </TooltipRoot>
            <PopoverContent>
              <SettingsPanel
                settings={settings}
                onChange={onSettingsChange}
                onOpenFile={handleOpenFile}
                onPrint={handlePrint}
              />
            </PopoverContent>
          </PopoverRoot>
        </div>
        <Progress
          value={Math.min(1, Math.max(0, progress)) * 100}
          aria-label="Reading progress"
          className={cn(
            "absolute inset-x-0 bottom-0 transition-opacity",
            fileName ? "opacity-100" : "opacity-0",
          )}
        />
      </header>
    </TooltipProvider>
  );
}
