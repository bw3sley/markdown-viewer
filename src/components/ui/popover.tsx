import { Popover as PopoverPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const popoverContentVariants = tv({
  base: "z-20 animate-fade rounded-2xl border border-border bg-surface shadow-xl outline-none",
  variants: {
    variant: {
      default: "",
    },
    size: {
      md: "w-76 p-3.5",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export type PopoverContentVariants = VariantProps<
  typeof popoverContentVariants
>;

export function PopoverRoot(
  props: ComponentProps<typeof PopoverPrimitive.Root>,
) {
  return <PopoverPrimitive.Root {...props} />;
}

export function PopoverTrigger(
  props: ComponentProps<typeof PopoverPrimitive.Trigger>,
) {
  return <PopoverPrimitive.Trigger {...props} />;
}

export interface PopoverContentProps
  extends ComponentProps<typeof PopoverPrimitive.Content>,
    PopoverContentVariants {}

export function PopoverContent({
  className,
  variant,
  size,
  align = "end",
  sideOffset = 8,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(popoverContentVariants({ variant, size }), className)}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

export { popoverContentVariants };
