import { DocumentSection } from "@/components/document-section";
import { ThemeSection } from "@/components/theme-section";
import { TypographySection } from "@/components/typography-section";
import { Separator } from "@/components/ui/separator";
import type { Settings } from "@/types/settings";

export interface SettingsPanelProps {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  onOpenFile: () => void;
  onPrint: () => void;
}

export function SettingsPanel({
  settings,
  onChange,
  onOpenFile,
  onPrint,
}: SettingsPanelProps) {
  return (
    <div className="flex flex-col gap-3">
      <DocumentSection onOpenFile={onOpenFile} onPrint={onPrint} />

      <Separator />

      <TypographySection settings={settings} onChange={onChange} />

      <Separator />

      <ThemeSection
        value={settings.theme}
        onChange={(theme) => onChange({ theme })}
      />
    </div>
  );
}
