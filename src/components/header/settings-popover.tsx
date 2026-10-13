import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { SettingsPanel } from "@/components/settings-panel/settings-panel";
import { Button } from "@/components/ui/button";
import {
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  TooltipContent,
  TooltipRoot,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Settings } from "@/types/settings";

export interface SettingsPopoverProps {
  settings: Settings;
  onSettingsChange: (patch: Partial<Settings>) => void;
  onOpenFile: () => void;
  onPrint: () => void;
}

export function SettingsPopover({
  settings,
  onSettingsChange,
  onOpenFile,
  onPrint,
}: SettingsPopoverProps) {
  const [open, setOpen] = useState(false);

  function handleOpenFile() {
    setOpen(false);
    onOpenFile();
  }

  function handlePrint() {
    setOpen(false);
    onPrint();
  }

  return (
    <PopoverRoot open={open} onOpenChange={setOpen}>
      <TooltipRoot>
        <TooltipTrigger asChild>
          <PopoverTrigger asChild>
            <Button
              size="lg"
              aria-label="Settings"
              data-testid="settings-button"
            >
              <SlidersHorizontal />
            </Button>
          </PopoverTrigger>
        </TooltipTrigger>

        <TooltipContent>Settings</TooltipContent>
      </TooltipRoot>

      <PopoverContent>
        <SettingsPanel
          settings={settings}
          onChange={onSettingsChange}
          onOpenFile={handleOpenFile}
          onPrint={handlePrint}
        />
      </PopoverContent>
    </PopoverRoot>
  );
}
