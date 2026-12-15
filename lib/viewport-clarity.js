const clamp = value => Math.max(0, Math.min(1, value));

export function getViewportClarity(top, bottom, viewportHeight) {
  if (viewportHeight <= 0) return 1;
  const edge = Math.min(220, viewportHeight * .22);
  return Math.min(clamp(bottom / edge), clamp((viewportHeight - top) / edge));
}
