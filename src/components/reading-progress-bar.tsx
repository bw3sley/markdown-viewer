import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface ReadingProgressBarProps {
  progress: number;
  visible: boolean;
}

export function ReadingProgressBar({
  progress,
  visible,
}: ReadingProgressBarProps) {
  return (
    <Progress
      value={Math.min(1, Math.max(0, progress)) * 100}
      aria-label="Reading progress"
      className={cn(
        "absolute inset-x-0 bottom-0 transition-opacity",
        visible ? "opacity-100" : "opacity-0",
      )}
    />
  );
}
