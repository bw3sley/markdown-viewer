import { File, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface FileInfoProps {
  fileName: string;
  stats: { words: number; minutes: number };
  onOpenFile: () => void;
}

export function FileInfo({ fileName, stats, onOpenFile }: FileInfoProps) {
  return (
    <>
      <File className="size-4 shrink-0 text-muted-foreground" />

      <span className="truncate font-code text-heading text-xs">
        {fileName}
      </span>

      <Badge className="shrink-0">
        {stats.words.toLocaleString()} words · {stats.minutes.toLocaleString()}{" "}
        min
      </Badge>

      <Button
        className="shrink-0"
        onClick={onOpenFile}
        data-testid="open-file-button"
      >
        <Upload />
        Open
      </Button>
    </>
  );
}
