import { ChevronDown } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const selectTriggerVariants = tv({
  base: [
    "inline-flex cursor-pointer items-center justify-between gap-2 border border-border bg-raised font-medium text-heading transition-colors duration-150",
    "outline-none focus-visible:ring-2 focus-visible:ring-accent",
    "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3 [&_svg]:text-faint-foreground",
  ],
  variants: {
    variant: {
      default: "rounded-lg",
    },
    size: {
      md: "py-1.5 pr-2 pl-2.5 text-xs",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export type SelectTriggerVariants = VariantProps<typeof selectTriggerVariants>;

export function SelectRoot(props: ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root {...props} />;
}

export function SelectValue(
  props: ComponentProps<typeof SelectPrimitive.Value>,
) {
  return <SelectPrimitive.Value {...props} />;
}

export interface SelectTriggerProps
  extends ComponentProps<typeof SelectPrimitive.Trigger>,
    SelectTriggerVariants {}

export function SelectTrigger({
  className,
  variant,
  size,
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      className={cn(selectTriggerVariants({ variant, size }), className)}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectContent({
  className,
  children,
  position = "popper",
  sideOffset = 4,
  ...props
}: ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position={position}
        sideOffset={sideOffset}
        className={cn(
          "z-30 min-w-(--radix-select-trigger-width) animate-fade overflow-hidden rounded-lg border border-border bg-surface p-1 shadow-xl",
          className,
        )}
        {...props}
      >
        <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        "cursor-pointer select-none rounded-md px-2 py-1.5 font-medium text-foreground text-xs outline-none data-[highlighted]:bg-raised data-[state=checked]:text-accent",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

export { selectTriggerVariants };
