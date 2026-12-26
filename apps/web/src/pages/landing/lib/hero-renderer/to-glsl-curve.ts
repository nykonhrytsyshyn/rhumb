/**
 * A GLSL function `name(x)` that runs a smooth (Catmull-Rom) curve through
 * `points`, spaced evenly from x = 0 to x = 1. Needs `cubic` in the shader.
 */
export function toGlslCurve(name: string, points: readonly number[]): string {
  const last = points.length - 1;
  const at = (index: number): string =>
    (points[Math.min(Math.max(index, 0), last)] ?? 0).toFixed(3);

  const segments = points.slice(0, -1).map((_, i) => {
    const end = ((i + 1) / last).toFixed(4);
    const knots = [at(i - 1), at(i), at(i + 1), at(i + 2)].join(", ");

    return `if (x <= ${end}) return cubic(${knots}, x * ${last.toFixed(1)} - ${i.toFixed(1)});`;
  });

  return `float ${name}(float x) {
  ${segments.join("\n  ")}
  return ${at(last)};
}`;
}
