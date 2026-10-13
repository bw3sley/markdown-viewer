# UI Component Library — Agent Guide

This document is the authoritative reference for creating and extending components in `src/components/ui/`. Any agent or developer adding new components **must** follow the patterns described here.

---

## Core Rules

| Rule | Detail |
|---|---|
| **File names** | `kebab-case.tsx`, e.g. `radio-group.tsx` |
| **Exports** | Only **named exports**. No default exports. |
| **Function style** | Components and helpers use `function Name() {}` declarations, never `const Name = () => {}`. Variant configs (`tv({...})`) and other non-function values still use `const`. |
| **Styling** | Use `tailwind-variants` (`tv`) + the `cn` utility. Never write ad-hoc inline class concatenation. |
| **Variants & Sizes** | Every component exposes `variant` and `size` props via `tailwind-variants` unless it has nothing to vary (e.g. `separator`), in which case they are omitted. |
| **Types** | Extend `ComponentProps<"element">` for native elements or `ComponentProps<typeof Primitive.X>` for Radix parts. In React 19 `ref` is a regular prop, so no `forwardRef`. |
| **Composition** | If a component is more than one DOM element working together (popover, select, tooltip), use the composition pattern: `ComponentRoot`, `ComponentTrigger`, `ComponentContent`... Simple leaf elements like `Button` and `Badge` do not need it. Composition lives only in `ui/`; feature components above it are single props-driven components. |
| **Radix UI** | Import from the unified package: `import { Popover as PopoverPrimitive } from "radix-ui"`. Prefer Radix for focus traps, ARIA and portals. |
| **`cn` usage** | Always call `cn(variantResult, className)` in that order. |
| **One component per file** | One component per file; sub-components get their own file. Only core primitives live in a subfolder (`ui/`); every other component sits flat in `src/components/`, never in a feature folder. Name files for what the component is (`file-info.tsx`, `wordmark.tsx`), never prefixed with the parent component's name (no `header-file-info.tsx`). No barrel/index files; import with full `@/` paths. |
| **Icons** | `lucide-react` only. Size icons from the component via `[&_svg]:size-*`. |
| **Sizes** | Tailwind scale values only. No arbitrary values like `text-[11px]`. 10px is `text-xxs`. |

---

## Imports Reference

```ts
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";
import { Slider as SliderPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
```

---

## Pattern 1 — Simple Component

For single-element, self-contained components (`Button`, `Badge`).

```tsx
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const badgeVariants = tv({
  base: "inline-flex items-center whitespace-nowrap rounded-full font-medium",
  variants: {
    variant: {
      default: "bg-raised text-faint-foreground",
      outline: "border border-border text-faint-foreground",
    },
    size: {
      sm: "px-1.5 py-0.5 text-xxs",
      md: "px-2 py-0.5 text-xs",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
});

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends ComponentProps<"span">, BadgeVariants {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}

export { badgeVariants };
```

**Checklist:**
- [ ] `tv()` defines `base`, `variants.variant`, `variants.size`, `defaultVariants`
- [ ] `VariantProps` is re-exported as a named type
- [ ] Props extend the matching HTML/Radix type + variants
- [ ] `cn(variants({ variant, size }), className)` in the render
- [ ] `xVariants` is exported for reuse

---

## Pattern 2 — Composition Component

For components made of several related parts. Parts are named exports using `ComponentName + PartName`.

**Examples:** `Popover` (`PopoverRoot`, `PopoverTrigger`, `PopoverContent`), `Select`, `Tooltip`.

**Checklist:**
- [ ] Root re-exports the Radix root (state lives in Radix)
- [ ] Only the visible parts carry `variant`/`size`
- [ ] Content parts render through a Portal

---

## Pattern 3 — Radix-backed Component with Slots

When several DOM nodes share variant styling (track + range + thumb in `Slider`, track + indicator in `Progress`), use `tv` slots:

```tsx
const { root, indicator } = progressVariants({ variant, size });
<ProgressPrimitive.Root className={cn(root(), className)} {...props}>
  <ProgressPrimitive.Indicator className={indicator()} />
</ProgressPrimitive.Root>
```

Call each slot as a function and apply `className` only on the outermost element.

---

## Design Tokens Reference

Tokens live in `src/index.css` and have light and dark values.

| Token utility | Usage |
|---|---|
| `bg-background` | App canvas |
| `bg-surface` | Panels, drop zone, TOC rail |
| `bg-raised` | Quiet filled controls, chips, hover fill |
| `border-border` | Dividers and outlines |
| `text-foreground` | Body text |
| `text-muted-foreground` | Secondary text and icons |
| `text-faint-foreground` | Labels and hints |
| `text-heading` | Headings and strong text |
| `bg-accent` / `text-accent` / `border-accent` | Accent actions, focus, active |
| `bg-accent-soft` | Selection |
| `bg-code` / `text-code-foreground` | Code and table headers |
| `ring-accent` | Focus indicators |
| `font-sans` / `font-body` / `font-heading` / `font-code` | UI, body, heading, code families |

---

## Variant Conventions

### `variant`

| Name | Purpose |
|---|---|
| `default` | Standard appearance |
| `ghost` | No border, no fill, hover fill |
| `outline` | Border-only |
| `link` | Inline text-like action (buttons only) |

### `size`

| Name | Use |
|---|---|
| `sm` | Compact controls (`Button`: 26px icon square for the stepper) |
| `md` | Default (always the default) |
| `lg` | Larger controls (`Button`: 32px icon square for the header) |

---

## Focus & Accessibility

- Always include `outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background` on interactive elements.
- Radix handles ARIA and keyboard behavior; do not add `role`, `aria-*` or key handlers manually unless needed.
- Disabled: `disabled:pointer-events-none disabled:opacity-50`.
- Icon-only buttons need an `aria-label` and a Tooltip.

---

## File Structure Summary

```
src/components/
├── ui/                      core primitives (the only subfolder)
│   ├── badge.tsx
│   ├── button.tsx
│   ├── popover.tsx
│   ├── progress.tsx
│   ├── radio-group.tsx
│   ├── select.tsx
│   ├── separator.tsx
│   ├── slider.tsx
│   └── tooltip.tsx
├── header.tsx               feature components, all flat
├── wordmark.tsx
├── file-info.tsx
├── toolbar.tsx
├── font-size-stepper.tsx
├── step-button.tsx
├── theme-toggle-button.tsx
├── settings-popover.tsx
├── settings-panel.tsx
├── section-label.tsx
├── document-section.tsx
├── typography-section.tsx
├── font-select.tsx
├── slider-row.tsx
├── theme-section.tsx
├── theme-picker.tsx
├── swatch-card.tsx
├── reading-progress-bar.tsx
├── toc-rail.tsx
├── heading-item.tsx
├── tick.tsx
├── markdown-prose.tsx
├── empty-state.tsx
├── drag-overlay.tsx
└── AGENTS.md  (this guide)
```

Import with full paths: `import { Header } from "@/components/header";`.

---

## Testing

Tests are not set up yet.
