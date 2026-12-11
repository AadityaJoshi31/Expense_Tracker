export const HEX_RE = /^#[0-9a-f]{6}$/i;


export function readableText(hex) {
  if (!HEX_RE.test(hex)) return "#ffffff";
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.65 ? "#1f2937" : "#ffffff";
}