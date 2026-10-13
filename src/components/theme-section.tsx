import { ThemePicker } from "@/components/theme-picker";
import { Label } from "@/components/ui/label";
import type { Theme } from "@/types/settings";

export interface ThemeSectionProps {
  value: Theme;
  onChange: (value: Theme) => void;
}

export function ThemeSection({ value, onChange }: ThemeSectionProps) {
  return (
    <section>
      <Label variant="section" size="sm">
        Theme
      </Label>

      <ThemePicker value={value} onChange={onChange} />
    </section>
  );
}
