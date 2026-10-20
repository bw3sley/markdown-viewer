import { useId } from "react";
import { Label } from "@/components/ui/label";
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface FontSelectProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}

export function FontSelect({
  label,
  value,
  options,
  onChange,
}: FontSelectProps) {
  const id = useId();

  return (
    <div className="flex items-center justify-between gap-3 px-1 py-1">
      <Label htmlFor={id}>{label}</Label>

      <SelectRoot value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-36">
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
    </div>
  );
}
