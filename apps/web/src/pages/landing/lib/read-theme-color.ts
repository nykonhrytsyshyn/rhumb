/** Any CSS colour (the theme uses oklch) as 0..1 RGB, resolved by a 2D canvas. */
export function readThemeColor(name: string): [number, number, number] {
  const context = document.createElement("canvas").getContext("2d");

  if (context === null) {
    return [0.5, 0.5, 0.5];
  }

  context.fillStyle = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  context.fillRect(0, 0, 1, 1);

  const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data;

  return [r / 255, g / 255, b / 255];
}
