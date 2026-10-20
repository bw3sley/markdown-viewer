import { Progress as ProgressPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const progressVariants = tv({
  slots: {
    root: "relative w-full overflow-hidden",
    indicator: "h-full w-full transition-transform duration-100 ease-linear",
  },
  variants: {
    variant: {
      default: { indicator: "bg-accent" },
    },
    size: {
      sm: { root: "h-0.5" },
      md: { root: "h-1.5" },
    },
  },
  defaultVariants: {
    variant: "default",
    size: "sm",
  },
});

export type ProgressVariants = VariantProps<typeof progressVariants>;

export interface ProgressProps
  extends ComponentProps<typeof ProgressPrimitive.Root>,
    ProgressVariants {}

export function Progress({
  className,
  value = 0,
  variant,
  size,
  ...props
}: ProgressProps) {
  const { root, indicator } = progressVariants({ variant, size });
  return (
    <ProgressPrimitive.Root
      value={value}
      className={cn(root(), className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={indicator()}
        style={{ transform: `translateX(-${100 - (value ?? 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { progressVariants };
