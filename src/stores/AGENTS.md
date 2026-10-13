# Stores

Zustand + Immer. One file per store, named `<name>-store.ts`, each exporting a `use<Name>Store` hook: `settings-store.ts` and `file-store.ts`.

## Scope

- Stores hold app state only: the user's reader settings (fonts, size, width; persisted) and the opened file.
- Drag state (`isDragActive`) and the file picker come straight from `react-dropzone` in `src/app.tsx`; do not mirror them in a store.
- Values derived from the DOM, such as scroll progress, live in hooks (`src/hooks/`), not in stores.
- The theme is not in a store: `next-themes` owns it (`ThemeProvider` in `src/main.tsx`, `useTheme()` in `ThemeToggleButton` and `ThemeSection`). `MarkdownProse` sets the reader font variables and size inline on the article. Stores stay free of DOM side effects.

## Pattern

- Curried form: `create<State & Actions>()(immer((set) => ({ ... })))`; add `persist` outside `immer` when the state must survive reloads (`settings-store.ts`).
- Separate non-exported `State` and `Actions` interfaces. A module-level `initialState` where a reset makes sense; `clear` is `set(() => ({ ...initialState }))` (returns a fresh object instead of mutating the draft).
- Actions are small, named by intent (`update`, `setFile`, `loadSample`, `clear`) and mutate the draft: `set((state) => { state.x = ... })`.
- Arrow-function action members are allowed here; the "function declarations" rule applies to named definitions, not members of the store object.
- Persisted stores use `partialize` to save data only (never actions) and a `merge` that spreads defaults first, so new settings added later get their defaults.
- Types come from `@/types/`.

## Consumption

- Only `src/app.tsx` reads the stores. It passes values and actions down as props; feature components stay props-driven and never import a store.
- No selectors are used today; the React Compiler is on. If a hot path needs them, select narrowly (and `useShallow` for object picks) instead of subscribing to the whole store.
- A new store goes in its own `<name>-store.ts` here.
