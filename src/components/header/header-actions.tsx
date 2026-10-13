import { FontSizeStepper } from "@/components/font-size-stepper/font-size-stepper";
import { SettingsPopover } from "@/components/header/settings-popover";
import { ThemeToggleButton } from "@/components/header/theme-toggle-button";
import { FONT_SIZE_MAX, FONT_SIZE_MIN } from "@/constants/settings";
import type { Settings } from "@/types/settings";

export interface HeaderActionsProps {
  settings: Settings;
  onSettingsChange: (patch: Partial<Settings>) => void;
  onOpenFile: () => void;
  onPrint: () => void;
}

export function HeaderActions({
  settings,
  onSettingsChange,
  onOpenFile,
  onPrint,
}: HeaderActionsProps) {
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
