# Markdown Viewer Design System & Layout Guidelines

## Overview

Markdown Viewer is a quiet desktop reader for markdown files. You open or drop a `.md` file, read it in a comfortable column with adjustable typography, jump around with a table of contents, and print or save it as PDF. It is not an editor.

**Core user flow:**
1. Open a file with the Open button, the drop zone, or by dragging it onto the window (or load the sample document).
2. Read it; the progress bar and the table of contents rail follow the scroll position.
3. Adjust text size, width, fonts and theme in the settings panel.
4. Print or save as PDF.

**Product boundaries (current):** one document at a time, no editing, no tabs, no search, no sync.

The visual language is calm and editorial: a warm off-white (or deep slate) canvas, one accent color, soft rounded surfaces, generous reading margins, and a frosted sticky top bar.

**Key Characteristics:**
- Light and dark themes, both token-driven; the user can pick the accent.
- Soft geometry: small controls use `rounded-md`/`rounded-lg`, panels `rounded-2xl`.
- Borders and surface contrast first; shadows only on floating panels.
- Tight, quiet UI chrome (`text-xxs` to `text-sm`) around a large, readable prose column.

## Colors

All colors are semantic tokens defined as CSS variables in `src/index.css` (oklch). Components use the token utilities, never raw values.

| Token | Light | Dark | Use |
|---|---|---|---|
| `background` | `oklch(98.6% 0.002 95)` | `oklch(16.5% 0.006 265)` | App canvas |
| `surface` | `oklch(100% 0 0)` | `oklch(19.5% 0.008 265)` | Panels, drop zone, TOC rail |
| `raised` | `oklch(96.5% 0.003 95)` | `oklch(24% 0.01 265)` | Quiet filled controls, chips, hover fill |
| `border` | `oklch(91.5% 0.004 95)` | `oklch(28% 0.01 265)` | Dividers, outlines, slider track |
| `foreground` | `oklch(31% 0.008 265)` | `oklch(83% 0.005 95)` | Body text |
| `muted-foreground` | `oklch(52% 0.008 265)` | `oklch(62% 0.008 265)` | Secondary text, icons |
| `faint-foreground` | `oklch(70% 0.006 265)` | `oklch(48% 0.008 265)` | Labels, hints |
| `heading` | `oklch(19% 0.01 265)` | `oklch(96% 0.003 95)` | Headings, strong text |
| `accent` | `oklch(52% 0.15 250)` | `oklch(74% 0.13 250)` | Links, focus, active states, progress |
| `accent-soft` | accent at 30% | accent at 35% | Selection, link underline |
| `code` | `oklch(97% 0.003 95)` | `oklch(22% 0.009 265)` | Code and table header fill |
| `code-foreground` | `oklch(30% 0.02 20)` | `oklch(88% 0.02 95)` | Inline code text |

The accent has four presets: `#3b6fd4`, `#2f7d5f`, `#8a4fbd`, `#c2603a`.

## Typography

Fonts are bundled with `@fontsource` packages.

- **UI** (`font-sans`): Geist. All chrome.
- **Body options:** Geist, IBM Plex Sans, Newsreader (serif), system.
- **Heading options:** Geist, Space Grotesk, Newsreader, IBM Plex Sans.
- **Code options:** Geist Mono, JetBrains Mono, system mono.

Body, heading and code choices are user settings stored as CSS variables on the reader.

### Size ladder (chrome)
`text-xxs` (10px, section labels), `text-xs` (filenames, chips, buttons, fields), `text-sm` (wordmark, menu rows), `text-base` (drop zone title). `text-xxs` is the only custom size.

### Prose
Base size is a user setting (14 to 24px). Ratios: h1 2.05x, h2 1.5x, h3 1.2x, h4-h6 1.05x, code and tables a few px smaller. Body line height 1.75, heading line height 1.25, `font-semibold` headings with slightly negative tracking.

## Layout

Follow Tailwind's spacing scale. Snap prototype values to the closest utility.

- Top bar: `h-13`, sticky, `px-5`, frosted (`bg-surface/80 backdrop-blur`), bottom border.
- Settings panel: `w-76`, `p-3.5`, `rounded-2xl`, opens under the top bar, right aligned.
- Drop zone: `w-100`, dashed border, `rounded-2xl`.
- Prose column: centered, width set by the user (600 to 1000px, step 20), `px-7 pt-16 pb-36`.
- TOC rail: fixed to the right edge, vertically centered, expands on hover.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | `bg-background` | Canvas |
| Panel | `bg-surface` + border | Drop zone, TOC rail |
| Floating | `bg-surface` + border + `shadow-xl` | Settings panel, TOC rail while hovered, drag badge |

## Motion

Keyframes live in `src/index.css` and are exposed as `animate-*` utilities:

- `animate-fade`: floating panels open with a small upward offset and scale.
- `animate-rise`: the reader and empty state rise into place.

Hover and focus use Tailwind's `transition-colors` with `duration-150`. The TOC label reveal uses `duration-300`. The reading progress bar width is not animated beyond a short linear transition.

## Shapes

`rounded-md` for icon buttons and small controls, `rounded-lg` for fields, action rows, code blocks and tables, `rounded-xl` for the TOC rail, `rounded-2xl` for panels and the drop zone, `rounded-full` for chips and the drag badge.

## Components

### UI Primitive Direction
Reusable components live in `src/components/ui/` and follow `src/components/AGENTS.md`. They stay generic.

Current primitive families: Button, Badge, Tooltip, Popover, Select, Slider, ToggleGroup, Separator, Progress.

### Feature Components
App-specific components live in `src/components/` above the primitive layer and are single props-driven components:
- **Chrome:** top bar, font size stepper, settings panel, theme picker
- **Reader:** markdown prose, TOC rail
- **Empty and drag states:** empty state (drop zone), drag overlay

### Component Principles
- Use semantic token classes, not hardcoded colors.
- Expose `variant` and `size` consistently on primitives.
- Prefer Radix UI for overlays and accessibility-sensitive controls.
- Icons come from Lucide only.

## Do's and Don'ts

### Do
- Use token-backed utilities from `src/index.css`.
- Snap sizes to the Tailwind scale; use `text-xxs` for 10px.
- Keep the chrome quiet so the document stays the focus.

### Don't
- Don't add arbitrary pixel classes (`text-[22px]`, `w-[306px]`).
- Don't introduce one-off colors inside components.
- Don't use unicode glyphs as icons.
- Don't render unsanitized markdown HTML.

## Responsive Behavior
- **Narrow windows (< 768px):** prose padding stays `px-7`, the settings panel is capped to the viewport width, the TOC rail stays collapsed to ticks.
- **Wide windows:** the prose column stays at the chosen width, centered.
- **Print:** top bar, TOC rail, settings and progress bar are hidden; the prose uses the full page width with no padding.

## Iteration Guide
1. Start from the semantic tokens in `src/index.css`.
2. Reuse existing primitives before creating new visual patterns.
3. Add app-specific components above the primitive layer, not inside it.
4. Update this file when visual rules or layout direction materially change.
