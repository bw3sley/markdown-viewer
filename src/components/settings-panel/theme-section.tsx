import { SectionLabel } from "@/components/settings-panel/section-label";
import { ThemePicker } from "@/components/theme-picker/theme-picker";
import type { Theme } from "@/types/settings";

export interface ThemeSectionProps {
  value: Theme;
  onChange: (value: Theme) => void;
}

export function ThemeSection({ value, onChange }: ThemeSectionProps) {
  return (
    <section>
      <SectionLabel>Theme</SectionLabel>

      <ThemePicker value={value} onChange={onChange} />
    </section>
  );
}
