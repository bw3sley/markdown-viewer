import { Label as LabelPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const labelVariants = tv({
  base: "select-none",
  variants: {
    variant: {
      field: "font-normal text-muted-foreground",
      section:
        "px-1 pb-1.5 font-semibold text-faint-foreground uppercase tracking-widest",
    },
    size: {
      sm: "text-xxs",
      md: "text-xs",
    },
  },
  defaultVariants: {
    variant: "field",
    size: "md",
  },
});

export type LabelVariants = VariantProps<typeof labelVariants>;

export interface LabelProps
  extends ComponentProps<typeof LabelPrimitive.Root>,
    LabelVariants {}

export function Label({ className, variant, size, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      className={cn(labelVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { labelVariants };
