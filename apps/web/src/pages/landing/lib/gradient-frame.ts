const MIN_ASPECT = 16 / 9;

export function gradientFrameSize(
  width: number,
  height: number,
): readonly [number, number] {
  return [Math.max(width, height * MIN_ASPECT), height];
}
