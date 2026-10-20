import { Slider as SliderPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const sliderVariants = tv({
  slots: {
    root: "relative flex flex-1 touch-none select-none items-center",
    track: "relative h-1 grow rounded-full bg-border",
    range: "absolute h-full rounded-full bg-transparent",
    thumb: [
      "block rounded-full border-2 border-accent bg-white shadow-sm",
      "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
    ],
  },
  variants: {
    variant: {
      default: {},
    },
    size: {
      md: { root: "h-3.5", thumb: "size-3.5" },
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export type SliderVariants = VariantProps<typeof sliderVariants>;

export interface SliderProps
  extends ComponentProps<typeof SliderPrimitive.Root>,
    SliderVariants {}

export function Slider({ className, variant, size, ...props }: SliderProps) {
  const { root, track, range, thumb } = sliderVariants({ variant, size });
  return (
    <SliderPrimitive.Root className={cn(root(), className)} {...props}>
      <SliderPrimitive.Track className={track()}>
        <SliderPrimitive.Range className={range()} />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className={thumb()} />
    </SliderPrimitive.Root>
  );
}

export { sliderVariants };
