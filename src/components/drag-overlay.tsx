import { Download } from "lucide-react";

export interface DragOverlayProps {
  visible: boolean;
}

export function DragOverlay({ visible }: DragOverlayProps) {
  if (!visible) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-2 z-30 flex items-center justify-center rounded-2xl border-2 border-accent border-dashed bg-accent/10 backdrop-blur-sm print:hidden">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 font-semibold text-heading text-sm shadow-xl">
        <Download className="size-4" />
        Drop to open
      </span>
    </div>
  );
}
