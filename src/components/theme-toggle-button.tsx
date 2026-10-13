import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  TooltipContent,
  TooltipRoot,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Theme } from "@/types/settings";

export interface ThemeToggleButtonProps {
  theme: Theme;
  onChange: (theme: Theme) => void;
}

export function ThemeToggleButton({ theme, onChange }: ThemeToggleButtonProps) {
  const isDark = theme === "dark";

  return (
    <TooltipRoot>
      <TooltipTrigger asChild>
        <Button
          size="lg"
          aria-label="Toggle theme"
          data-testid="theme-toggle"
          onClick={() => onChange(isDark ? "light" : "dark")}
        >
          {isDark ? <Sun /> : <Moon />}
        </Button>
      </TooltipTrigger>

      <TooltipContent>Toggle theme</TooltipContent>
    </TooltipRoot>
  );
}
