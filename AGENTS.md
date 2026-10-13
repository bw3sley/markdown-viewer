# AGENTS.md

## Project Context

Markdown Viewer is a cross-platform desktop app (Tauri v2) for reading markdown documents, mostly AI-generated docs, and exporting them as PDF. It was ported from a plain-HTML prototype that is no longer in this branch. `DESIGN.md` and the existing components are now the visual and behavioral reference. Mentions of the prototype below are historical.

## Package Manager

**Always use `npm`.** Never use `pnpm` or `yarn`.

```bash
npm install           # install deps
npm run dev           # Vite dev server on http://localhost:1420
npm run build         # type-check + production web build
npm run tauri dev     # run the desktop app
npm run tauri build   # bundle the desktop app
npm run lint          # lint + format check via Biome
npm run format        # format via Biome
npm run lint:fix      # apply Biome fixes
```

## Stack notes

Stack and file layout live in `package.json` and the tree; only the non-obvious parts are listed here.

- Tauri v2 + Vite + React 19; Tailwind v4 with CSS variable theme tokens in `src/index.css`.
- Light and dark themes are managed by `next-themes` (`ThemeProvider` in `src/main.tsx`, class strategy, stored under `markdown-viewer:theme`) which toggles the `dark` class on `<html>`; the accent color is the `--accent` token in `src/index.css`.
- Fonts are bundled with `@fontsource` packages so the app works offline. Do not load fonts from a CDN.
- Opening and dropping files uses `react-dropzone` directly in `src/app.tsx` (no wrapper hook). The Tauri window sets `dragDropEnabled: false` so the webview delivers normal browser drop events with `File` objects, which keeps one code path for the browser and the desktop app.
- Markdown is rendered with `react-markdown` (+ `remark-gfm`, `rehype-slug`) and styled with `@tailwindcss/typography` mapped to the design tokens. Raw HTML in markdown is not rendered; do not add `rehype-raw`.
- App state lives in zustand + immer stores in `src/stores/` (`settings-store.ts` persisted to localStorage, `file-store.ts`). Only `src/app.tsx` reads them and passes props down. `motion` drives scroll progress in `src/hooks/use-reading-progress.ts`.
- React Compiler is enabled in `vite.config.ts` (`reactCompilerPreset`). Do not use `useMemo`, `useCallback` or `memo`; write plain code.

## Path Aliases

`@/*` maps to `./src/*` (set in `tsconfig.json` and `vite.config.ts`).

## Design Reference

For UI, layout, styling, and visual refinement work, read and follow `@DESIGN.md` before making changes.

## Migrating the HTML Prototype (historical)

The prototype is gone from this branch; these rules still describe how UI patterns were translated.

- Translate repeated patterns into `src/components/ui/` primitives; translate one-off markup into feature components, flat in `src/components/`, that compose those primitives.
- Create a shared `/ui` component only when the pattern is generic (no Markdown Viewer meaning) **and** the live UI renders it. Do not add primitives speculatively.
- Feature components are single props-driven components. Do not build Root/Part composition above the `/ui` layer.
- Inline `style` values from the prototype become semantic token utilities; never copy color values into components.
- Pixel values snap to the nearest Tailwind scale value. Never write arbitrary values like `text-[22px]` or `w-[306px]`. The only custom size is `text-xxs` (10px).
- Icons come from `lucide-react` only. Never use unicode glyphs or inline SVG as icons.

## Key Conventions

- Reusable UI belongs in `src/components/ui/`; feature components live in `src/components/`.
- Component rules for `src/components/ui/` live in `src/components/AGENTS.md` and must be followed.
- Use `cn()` from `src/lib/utils.ts` for class merging.
- Use semantic Tailwind tokens like `bg-background`, `text-foreground`, `border-border` instead of hardcoded colors.
- Prefer Radix primitives (`radix-ui` package) for accessibility-sensitive controls such as popovers, selects, sliders and tooltips.
- `src/lib/` holds only `utils.ts`. Other code goes in `src/hooks/`, `src/utils/`, `src/constants/` and `src/types/`.
- Use named exports only. No default exports.
- Write functions as `function fn() {}` declarations, not `const fn = () => {}`. Inline one-off callbacks (`array.map((x) => ...)`, `onClick={() => ...}`) are unaffected.
- Biome is the linter and formatter. Do not add ESLint or Prettier config.
- Always use braces and line breaks for `if`, never a single-line `if (x) return null;`. Enforced by Biome (`useBlockStatements`), along with no nested ternaries and no `else` after `return`:

  ```ts
  if (condition) {
    return null;
  }
  ```

- One component per file. Sub-components get their own file. Only core primitives live in a subfolder (`src/components/ui/`); every other component sits flat in `src/components/`, with no feature folders and no parent-name prefixes in file names (`file-info.tsx`, not `header-file-info.tsx`).

## Folder Rules

Each of these has its own AGENTS.md that must be followed when working there:

- `src/components/AGENTS.md` - UI primitives
- `src/stores/AGENTS.md` - zustand stores

## Documentation Rules

- Keep `DESIGN.md` updated when the visual language, layout rules, or token strategy changes.
- Keep this file updated when scripts, conventions, or folder rules change.
- Keep the folder-level AGENTS.md files updated when their folder's rules or files change.
- Keep `CLAUDE.md` as a pointer file only.
