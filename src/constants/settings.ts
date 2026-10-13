import type {
  BodyFont,
  CodeFont,
  HeadingFont,
  Settings,
} from "@/types/settings";

export const DEFAULT_SETTINGS: Settings = {
  theme: "light",
  accent: null,
  fontBody: "geist",
  fontHeading: "geist",
  fontCode: "geistMono",
  fontSize: 17,
  measure: 720,
};

export const FONT_SIZE_MIN = 14;
export const FONT_SIZE_MAX = 24;
export const MEASURE_MIN = 600;
export const MEASURE_MAX = 1000;
export const MEASURE_STEP = 20;

export const ACCENT_PRESETS = ["#3b6fd4", "#2f7d5f", "#8a4fbd", "#c2603a"];

const GEIST = '"Geist Variable", -apple-system, BlinkMacSystemFont, sans-serif';
const PLEX = '"IBM Plex Sans", -apple-system, sans-serif';
const NEWSREADER = '"Newsreader Variable", Georgia, serif';
const GROTESK = '"Space Grotesk Variable", -apple-system, sans-serif';
const SYSTEM =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, sans-serif';

export const BODY_FONTS: { value: BodyFont; label: string; stack: string }[] = [
  { value: "geist", label: "Geist", stack: GEIST },
  { value: "plex", label: "IBM Plex Sans", stack: PLEX },
  { value: "newsreader", label: "Newsreader", stack: NEWSREADER },
  { value: "system", label: "System", stack: SYSTEM },
];

export const HEADING_FONTS: {
  value: HeadingFont;
  label: string;
  stack: string;
}[] = [
  { value: "geist", label: "Geist", stack: GEIST },
  { value: "grotesk", label: "Space Grotesk", stack: GROTESK },
  { value: "newsreader", label: "Newsreader", stack: NEWSREADER },
  { value: "plex", label: "IBM Plex Sans", stack: PLEX },
];

export const CODE_FONTS: { value: CodeFont; label: string; stack: string }[] = [
  {
    value: "geistMono",
    label: "Geist Mono",
    stack: '"Geist Mono Variable", ui-monospace, monospace',
  },
  {
    value: "jetbrains",
    label: "JetBrains Mono",
    stack: '"JetBrains Mono", ui-monospace, monospace',
  },
  {
    value: "systemMono",
    label: "System mono",
    stack: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  },
];
