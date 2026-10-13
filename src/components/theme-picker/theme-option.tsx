import { RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import type { Theme } from "@/types/settings";

export interface ThemeOptionProps {
  value: Theme;
  label: string;
  preview: string;
  selected: boolean;
}

export function ThemeOption({
  value,
  label,
  preview,
  selected,
}: ThemeOptionProps) {
  return (
    <RadioGroupItem value={value} data-testid={`theme-${value}`}>
      <span
        className={cn(
          "flex h-9 w-full items-center justify-center rounded-lg border font-semibold text-sm",
          preview,
        )}
      >
        Aa
      </span>

      <span
        className={cn(
          "font-medium",
          selected ? "text-heading" : "text-muted-foreground",
        )}
      >
        {label}
      </span>
    </RadioGroupItem>
  );
}
