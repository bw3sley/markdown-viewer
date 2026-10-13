import { ThemeOption } from "@/components/theme-picker/theme-option";
import { RadioGroupRoot } from "@/components/ui/radio-group";
import type { Theme } from "@/types/settings";

const THEMES: { value: Theme; label: string; preview: string }[] = [
  {
    value: "light",
    label: "Light",
    preview: "border-slate-200 bg-white text-slate-900",
  },
  {
    value: "dark",
    label: "Dark",
    preview: "border-slate-700 bg-slate-900 text-slate-50",
  },
];

export interface ThemePickerProps {
  value: Theme;
  onChange: (value: Theme) => void;
}

export function ThemePicker({ value, onChange }: ThemePickerProps) {
  return (
    <RadioGroupRoot
      value={value}
      onValueChange={(next) => onChange(next as Theme)}
      aria-label="Theme"
    >
      {THEMES.map((theme) => (
        <ThemeOption
          key={theme.value}
          value={theme.value}
          label={theme.label}
          preview={theme.preview}
          selected={value === theme.value}
        />
      ))}
    </RadioGroupRoot>
  );
}
