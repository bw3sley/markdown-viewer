import { File, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const WORDS_PER_MINUTE = 220;

export interface HeaderFileInfoProps {
  fileName: string;
  wordCount: number;
  onOpenFile: () => void;
}

export function HeaderFileInfo({
  fileName,
  wordCount,
  onOpenFile,
}: HeaderFileInfoProps) {
  const readingMinutes = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));

  return (
    <>
      <File className="size-4 shrink-0 text-muted-foreground" />

      <span className="truncate font-code text-heading text-xs">
        {fileName}
      </span>

      <Badge className="shrink-0">
        {wordCount.toLocaleString()} words · {readingMinutes.toLocaleString()}{" "}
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
