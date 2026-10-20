import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const radioGroupItemVariants = tv({
  base: [
    "flex cursor-pointer flex-col items-center border-2 border-border bg-transparent transition-colors duration-150",
    "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
    "data-[state=checked]:border-accent data-[state=checked]:bg-accent/10",
  ],
  variants: {
    variant: {
      card: "rounded-xl",
    },
    size: {
      md: "gap-1.5 p-2 text-xs",
    },
  },
  defaultVariants: {
    variant: "card",
    size: "md",
  },
});

export type RadioGroupItemVariants = VariantProps<
  typeof radioGroupItemVariants
>;

export function RadioGroupRoot({
  className,
  ...props
}: ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      className={cn("grid grid-cols-2 gap-2", className)}
      {...props}
    />
  );
}

export interface RadioGroupItemProps
  extends ComponentProps<typeof RadioGroupPrimitive.Item>,
    RadioGroupItemVariants {}

export function RadioGroupItem({
  className,
  variant,
  size,
  ...props
}: RadioGroupItemProps) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(radioGroupItemVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { radioGroupItemVariants };
