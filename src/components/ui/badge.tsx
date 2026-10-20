import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const badgeVariants = tv({
  base: "inline-flex items-center whitespace-nowrap font-medium text-faint-foreground",
  variants: {
    variant: {
      default: "rounded-full bg-raised",
      outline: "rounded-md border border-border",
    },
    size: {
      sm: "px-1.5 py-0.5 text-xxs",
      md: "px-2 py-0.5 text-xs",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends ComponentProps<"span">, BadgeVariants {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { badgeVariants };
