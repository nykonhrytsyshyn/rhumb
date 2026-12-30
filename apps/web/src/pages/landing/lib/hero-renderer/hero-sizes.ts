import { WHEEL_BOX, WHEEL_MIN_WIDTH } from "../../config/hero";
import { gradientFrameSize } from "../gradient-frame";

const FIELD_SCALE = 0.5;
const MAX_PIXEL_RATIO = 2;

export interface HeroSizes {
  readonly size: readonly [number, number];
  readonly field: readonly [number, number];
  readonly target: readonly [number, number];
  readonly frame: readonly [number, number];
  readonly scale: number;
}

export function heroSizes(
  width: number,
  height: number,
  pixelRatio: number,
): HeroSizes {
  const ratio = Math.min(pixelRatio, MAX_PIXEL_RATIO);

  return {
    size: [width, height],
    field: [Math.ceil(width * FIELD_SCALE), Math.ceil(height * FIELD_SCALE)],
    target: [Math.round(width * ratio), Math.round(height * ratio)],
    frame: gradientFrameSize(width, height),
    scale: Math.min(
      Math.max(width / WHEEL_BOX[0], height / WHEEL_BOX[1]),
      width / WHEEL_MIN_WIDTH,
    ),
  };
}
