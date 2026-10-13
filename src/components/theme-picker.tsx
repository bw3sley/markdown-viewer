import { RadioGroupItem, RadioGroupRoot } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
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
        <RadioGroupItem
          key={theme.value}
          value={theme.value}
          data-testid={`theme-${theme.value}`}
        >
          <span
            className={cn(
              "flex h-9 w-full items-center justify-center rounded-lg border font-semibold text-sm",
              theme.preview,
            )}
          >
            Aa
          </span>
          <span
            className={cn(
              "font-medium",
              value === theme.value ? "text-heading" : "text-muted-foreground",
            )}
          >
            {theme.label}
          </span>
        </RadioGroupItem>
      ))}
    </RadioGroupRoot>
  );
}
