export function fontStack(
  fonts: { value: string; stack: string }[],
  value: string,
) {
  return fonts.find((font) => font.value === value)?.stack ?? fonts[0].stack;
}
