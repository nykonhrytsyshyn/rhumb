import {
  CREST,
  CREST_MIN,
  CREST_RANGE,
  CURVE_SAMPLES,
  GLOW,
} from "../config/hero-wave";
import { catmullRomAt } from "./catmull-rom-at";

/**
 * Both wave curves as one row of RGBA texels, so the shader looks them up
 * instead of walking them for every pixel. Red and green hold the crest height
 * in 16 bits, blue holds the glow.
 */
export function buildCurvePixels(): Uint8Array {
  const pixels = new Uint8Array(CURVE_SAMPLES * 4);

  for (let i = 0; i < CURVE_SAMPLES; i += 1) {
    const x = i / (CURVE_SAMPLES - 1);
    const height = (catmullRomAt(CREST, x) - CREST_MIN) / CREST_RANGE;
    const packed = Math.round(height * 65535);
    const glow = Math.min(Math.max(catmullRomAt(GLOW, x), 0), 1);

    pixels.set([packed >> 8, packed & 255, Math.round(glow * 255), 255], i * 4);
  }

  return pixels;
}
