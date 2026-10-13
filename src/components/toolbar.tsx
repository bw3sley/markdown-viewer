import { FontSizeStepper } from "@/components/font-size-stepper";
import { SettingsPopover } from "@/components/settings-popover";
import { ThemeToggleButton } from "@/components/theme-toggle-button";
import { FONT_SIZE_MAX, FONT_SIZE_MIN } from "@/constants/settings";
import type { Settings } from "@/types/settings";

export interface ToolbarProps {
  settings: Settings;
  onSettingsChange: (patch: Partial<Settings>) => void;
  onOpenFile: () => void;
  onPrint: () => void;
}

export function Toolbar({
  settings,
  onSettingsChange,
  onOpenFile,
  onPrint,
}: ToolbarProps) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <FontSizeStepper
        value={settings.fontSize}
        min={FONT_SIZE_MIN}
        max={FONT_SIZE_MAX}
        onChange={(fontSize) => onSettingsChange({ fontSize })}
      />

      <ThemeToggleButton
        theme={settings.theme}
        onChange={(theme) => onSettingsChange({ theme })}
      />

      <SettingsPopover
        settings={settings}
        onSettingsChange={onSettingsChange}
        onOpenFile={onOpenFile}
        onPrint={onPrint}
      />
    </div>
  );
}
