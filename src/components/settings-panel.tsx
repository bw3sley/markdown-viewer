import { Printer, Upload } from "lucide-react";
import type { ReactNode } from "react";
import { ThemePicker } from "@/components/theme-picker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import {
  BODY_FONTS,
  CODE_FONTS,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  HEADING_FONTS,
  MEASURE_MAX,
  MEASURE_MIN,
  MEASURE_STEP,
} from "@/constants/settings";
import type { Settings } from "@/types/settings";

export interface SettingsPanelProps {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  onOpenFile: () => void;
  onPrint: () => void;
}

interface FontSelectProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="px-1 pb-1.5 font-semibold text-faint-foreground text-xxs uppercase tracking-widest">
      {children}
    </div>
  );
}

function FontSelect({ label, value, options, onChange }: FontSelectProps) {
  return (
    <div className="flex items-center justify-between gap-3 px-1 py-1">
      <span className="text-muted-foreground text-xs">{label}</span>
      <SelectRoot value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label} className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
    </div>
  );
}

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

function SliderRow({ label, value, min, max, step, onChange }: SliderRowProps) {
  return (
    <div className="flex items-center gap-3 px-1 py-1.5">
      <span className="w-16 shrink-0 text-muted-foreground text-xs">
        {label}
      </span>
      <Slider
        aria-label={label}
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([next]) => onChange(next)}
      />
      <span className="min-w-10 shrink-0 text-right font-code text-faint-foreground text-xs tabular-nums">
        {value}px
      </span>
    </div>
  );
}

export function SettingsPanel({
  settings,
  onChange,
  onOpenFile,
  onPrint,
}: SettingsPanelProps) {
  return (
    <div className="flex flex-col gap-3">
      <section>
        <SectionLabel>Document</SectionLabel>
        <Button
          className="w-full justify-start gap-2.5 rounded-lg px-2.5 py-2 text-heading text-sm"
          onClick={onOpenFile}
        >
          <Upload />
          <span className="flex-1 text-left">Open a file</span>
          <Badge variant="outline" size="sm">
            drag &amp; drop
          </Badge>
        </Button>
        <Button
          className="w-full justify-start gap-2.5 rounded-lg px-2.5 py-2 text-heading text-sm"
          onClick={onPrint}
        >
          <Printer />
          <span className="flex-1 text-left">Print / Save as PDF</span>
        </Button>
      </section>
      <Separator />
      <section>
        <SectionLabel>Typography</SectionLabel>
        <FontSelect
          label="Body"
          value={settings.fontBody}
          options={BODY_FONTS}
          onChange={(value) =>
            onChange({ fontBody: value as Settings["fontBody"] })
          }
        />
        <FontSelect
          label="Headings"
          value={settings.fontHeading}
          options={HEADING_FONTS}
          onChange={(value) =>
            onChange({ fontHeading: value as Settings["fontHeading"] })
          }
        />
        <FontSelect
          label="Code"
          value={settings.fontCode}
          options={CODE_FONTS}
          onChange={(value) =>
            onChange({ fontCode: value as Settings["fontCode"] })
          }
        />
        <SliderRow
          label="Text size"
          value={settings.fontSize}
          min={FONT_SIZE_MIN}
          max={FONT_SIZE_MAX}
          step={1}
          onChange={(fontSize) => onChange({ fontSize })}
        />
        <SliderRow
          label="Width"
          value={settings.measure}
          min={MEASURE_MIN}
          max={MEASURE_MAX}
          step={MEASURE_STEP}
          onChange={(measure) => onChange({ measure })}
        />
      </section>
      <Separator />
      <section>
        <SectionLabel>Theme</SectionLabel>
        <ThemePicker
          value={settings.theme}
          onChange={(theme) => onChange({ theme })}
        />
      </section>
    </div>
  );
}
