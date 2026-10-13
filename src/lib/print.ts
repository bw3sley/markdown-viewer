const PRINT_DELAY_MS = 60;

export function printDocument() {
  window.setTimeout(() => window.print(), PRINT_DELAY_MS);
}
