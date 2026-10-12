import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const buttonVariants = tv({
  base: [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-medium transition-colors duration-150",
    "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  variants: {
    variant: {
      ghost:
        "text-muted-foreground hover:bg-raised hover:text-heading aria-pressed:bg-raised aria-pressed:text-heading data-[state=open]:bg-raised data-[state=open]:text-heading",
      link: "text-accent hover:underline",
    },
    size: {
      sm: "size-6.5 text-xs [&_svg]:size-3.5",
      md: "px-2.5 py-1.5 text-xs [&_svg]:size-3.5",
      lg: "size-8 text-xs [&_svg]:size-4",
    },
  },
  defaultVariants: {
    variant: "ghost",
    size: "md",
  },
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;

export interface ButtonProps extends ComponentProps<"button">, ButtonVariants {}

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
