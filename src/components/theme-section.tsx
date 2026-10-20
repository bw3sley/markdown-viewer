import { useTheme } from "next-themes";
import { ThemePicker } from "@/components/theme-picker";
import { Label } from "@/components/ui/label";

export function ThemeSection() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <section>
      <Label variant="section" size="sm">
        Theme
      </Label>

      <ThemePicker
        value={resolvedTheme === "dark" ? "dark" : "light"}
        onChange={setTheme}
      />
    </section>
  );
}
