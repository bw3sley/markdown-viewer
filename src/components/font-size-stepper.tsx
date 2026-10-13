import { Minus, Plus } from "lucide-react";
import { StepButton } from "@/components/step-button";

export interface FontSizeStepperProps {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function FontSizeStepper({
  value,
  min,
  max,
  onChange,
}: FontSizeStepperProps) {
  return (
    <div className="flex items-center gap-px rounded-lg bg-raised p-0.5">
      <StepButton
        label="Smaller text"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus />
      </StepButton>

      <span className="min-w-6 text-center font-code text-heading text-xs tabular-nums">
        {value}
      </span>

      <StepButton
        label="Larger text"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Plus />
      </StepButton>
    </div>
  );
}
