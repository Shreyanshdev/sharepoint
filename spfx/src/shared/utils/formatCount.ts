/** 6100 -> "6.1k", 950 -> "950", 12000 -> "12k" (Figma QuickLinks tiles: "6.1k files"/"3k files"). */
export function formatCount(value: number): string {
  if (value < 1000) return String(value);
  const thousands = value / 1000;
  const rounded = Math.round(thousands * 10) / 10;
  return `${rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1)}k`;
}
