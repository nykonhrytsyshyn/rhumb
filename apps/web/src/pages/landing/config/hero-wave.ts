// The top wave, measured from the mock-up every 5% of the width.
// Crest height: 0 is the top edge of the screen, 1 the bottom one.
export const CREST = [
  0.202, 0.188, 0.19, 0.206, 0.23, 0.258, 0.282, 0.296, 0.3, 0.29, 0.254, 0.194,
  0.118, 0.046, -0.012, -0.056, -0.09, -0.118, -0.142, -0.162, -0.18,
] as const;

// How much of the negative colour the crest reaches at the same places.
export const GLOW = [
  0.25, 0.31, 0.36, 0.4, 0.45, 0.5, 0.56, 0.62, 0.67, 0.72, 0.75, 0.76, 0.74,
  0.69, 0.56, 0.36, 0.16, 0.04, 0.0, 0.0, 0.0,
] as const;

/** Texels in the curve texture, and the crest heights its 16 bits span. */
export const CURVE_SAMPLES = 1024;
export const CREST_MIN = -0.5;
export const CREST_RANGE = 1;
