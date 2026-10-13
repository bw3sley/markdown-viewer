import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  TooltipContent,
  TooltipRoot,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
      <TooltipRoot>
        <TooltipTrigger asChild>
          <Button
            size="sm"
            aria-label="Smaller text"
            disabled={value <= min}
            onClick={() => onChange(Math.max(min, value - 1))}
          >
            <Minus />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Smaller text</TooltipContent>
      </TooltipRoot>
      <span className="min-w-6 text-center font-code text-heading text-xs tabular-nums">
        {value}
      </span>
      <TooltipRoot>
        <TooltipTrigger asChild>
          <Button
            size="sm"
            aria-label="Larger text"
            disabled={value >= max}
            onClick={() => onChange(Math.min(max, value + 1))}
          >
            <Plus />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Larger text</TooltipContent>
      </TooltipRoot>
    </div>
  );
}
