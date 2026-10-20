import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

export function SliderRow({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: SliderRowProps) {
  return (
    <div className="flex items-center gap-3 px-1 py-1.5">
      <Label className="w-16 shrink-0">{label}</Label>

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
