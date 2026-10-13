import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface EmptyStateProps {
  onOpenFile: () => void;
  onLoadSample: () => void;
}

export function EmptyState({ onOpenFile, onLoadSample }: EmptyStateProps) {
  return (
    <div className="flex flex-1 animate-rise flex-col items-center justify-center gap-4.5 pb-16">
      <button
        type="button"
        onClick={onOpenFile}
        data-testid="drop-zone"
        className="flex w-116 cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-border border-dashed bg-surface px-8 py-13 text-center outline-none transition-colors duration-200 hover:border-accent focus-visible:border-accent"
      >
        <span className="mb-2 inline-flex size-13 items-center justify-center rounded-2xl bg-raised text-muted-foreground">
          <FileText className="size-6" />
        </span>

        <span className="font-semibold text-base text-heading">
          Drop a markdown file
        </span>

        <span className="text-faint-foreground text-xs">
          or click to browse — .md and .markdown
        </span>
      </button>

      <Button variant="link" onClick={onLoadSample} data-testid="load-sample">
        Load a sample document
      </Button>
    </div>
  );
}
