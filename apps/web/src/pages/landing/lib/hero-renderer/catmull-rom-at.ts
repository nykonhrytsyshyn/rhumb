/**
 * A smooth (Catmull-Rom) curve through `points`, spaced evenly from x = 0 to
 * x = 1. The end segments carry on past both ends.
 */
export function catmullRomAt(points: readonly number[], x: number): number {
  const last = points.length - 1;
  const at = (index: number): number =>
    points[Math.min(Math.max(index, 0), last)] ?? 0;

  if (x > 1) {
    return at(last);
  }

  const i = Math.min(Math.max(Math.ceil(x * last) - 1, 0), last - 1);
  const t = x * last - i;
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];

  return (
    b +
    0.5 *
      t *
      (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))
  );
}
