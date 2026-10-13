import { Printer, Upload } from "lucide-react";
import { SectionLabel } from "@/components/settings-panel/section-label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface DocumentSectionProps {
  onOpenFile: () => void;
  onPrint: () => void;
}

export function DocumentSection({ onOpenFile, onPrint }: DocumentSectionProps) {
  return (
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
  );
}
