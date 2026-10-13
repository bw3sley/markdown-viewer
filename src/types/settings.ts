export type Theme = "light" | "dark";
export type BodyFont = "geist" | "plex" | "newsreader" | "system";
export type HeadingFont = "geist" | "grotesk" | "newsreader" | "plex";
export type CodeFont = "geistMono" | "jetbrains" | "systemMono";

export interface Settings {
  theme: Theme;
  /** CSS color overriding the theme accent, or null for the default. */
  accent: string | null;
  fontBody: BodyFont;
  fontHeading: HeadingFont;
  fontCode: CodeFont;
  /** Prose base size in px. */
  fontSize: number;
  /** Prose column width in px. */
  measure: number;
}
