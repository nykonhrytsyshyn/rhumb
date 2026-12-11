import { CREST_MIN, CREST_RANGE, CURVE_SAMPLES } from "./hero-wave";

export const VERTEX_SHADER = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// The soft part of the picture, drawn small into a texture: red is how far a
// pixel goes from the theme colour to its negative, green the specular streak.
export const FIELD_SHADER = `
precision highp float;
uniform vec2 size;
uniform vec2 target;
uniform vec2 frame;
uniform float time;
uniform sampler2D curves;

float square(float x) {
  return x * x;
}

vec4 curve(float x) {
  float texel = clamp(x, 0.0, 1.0) * ${(CURVE_SAMPLES - 1).toFixed(1)} + 0.5;
  return texture2D(curves, vec2(texel / ${CURVE_SAMPLES.toFixed(1)}, 0.5));
}

float crestOf(vec4 texel) {
  return dot(texel.rg, vec2(65280.0, 255.0) / 65535.0) * ${CREST_RANGE.toFixed(1)}
    + (${CREST_MIN.toFixed(1)});
}

// Returns vec2(intensity, specularStreak)
vec2 topWave(vec2 p) {
  // Multi-harmonic silk undulation so motion never feels mechanical
  float wave1 = sin(p.x * 5.5 + time * 0.55);
  float wave2 = cos(p.x * 11.0 - time * 0.38 + p.y * 2.0);
  float y = p.y + 0.008 * wave1 + 0.0035 * wave2;

  vec4 here = curve(p.x);
  float crest = crestOf(here);
  float slope = (crestOf(curve(p.x + 0.01)) - crestOf(curve(p.x - 0.01)))
    * 50.0 * frame.y / frame.x;
  float norm = sqrt(1.0 + square(slope));
  float d = (y - crest) / norm;

  // Travelling light waves rolling across the ribbon
  float shimmer1 = 0.5 + 0.5 * sin(p.x * 7.5 - time * 1.15 + sin(p.x * 3.0 + time * 0.3));
  float shimmer2 = 0.5 + 0.5 * cos(p.x * 13.0 - time * 1.85 - p.y * 4.0);
  float flow = mix(shimmer1, shimmer2, 0.4);

  float leftCrisp = 1.0 - smoothstep(0.26, 0.42, p.x);
  float leftPocket = 1.0 - smoothstep(0.0, 0.16, p.x);
  float flare = smoothstep(0.38, 0.72, p.x);
  float above = max(-d, 0.0);
  float below = max(d, 0.0);
  float aboveRadius = mix(0.072, 0.024, leftCrisp) + 0.054 * flare * flare;
  float gaussMix = mix(0.20, 0.82, leftCrisp);

  float belowRadius = 0.015 + 0.028 * flare + 0.036 * leftPocket;
  float belowProfile = mix(
    exp(-square(below / belowRadius)),
    exp(-below / (belowRadius * 1.15)),
    0.45 * leftPocket
  );

  float line = d < 0.0
    ? mix(
        exp(-above / aboveRadius),
        exp(-square(above / (aboveRadius * 1.35))),
        gaussMix
      )
    : belowProfile;

  float strength = here.b * (0.90 + 0.18 * flow);

  float upperStart = 0.25 - 0.35 * clamp(p.y, 0.0, 0.22);
  float upperContinuation = d < 0.0
    ? 0.095 * exp(-square(above / 0.28))
      * smoothstep(upperStart, upperStart + 0.13, p.x)
      * (1.0 - smoothstep(0.58, 0.76, p.x))
    : 0.0;

  float light = strength * line + upperContinuation * (1.0 - line);

  // Breathing shadow fold over the crest
  if (d < 0.0) {
    float darkTaper = smoothstep(0.20, 0.56, p.x);
    float bandCenter = mix(0.055, 0.125, darkTaper)
      + 0.025 * flare
      + 0.006 * sin(p.x * 4.0 - time * 0.45);
    float baseWidth = mix(0.005, 0.068, darkTaper) * smoothstep(0.08, 0.20, p.x);
    float bandWidth = above > bandCenter ? baseWidth * 1.25 : baseWidth * 0.85;
    float bandDepth = (0.72 + 0.10 * (1.0 - shimmer1))
      * smoothstep(0.14, 0.26, p.x)
      * (1.0 - smoothstep(0.60, 0.74, p.x));
    float darkBand = 1.0 - bandDepth * exp(-square((above - bandCenter) / max(bandWidth, 0.001)));
    light *= darkBand;
  }

  // Lower branch joining the main crest tangentially
  float joinT = clamp(p.x / 0.18, 0.0, 1.0);
  float apart = 1.0 - joinT;
  float apartSq = apart * apart;
  float apartSqrt = sqrt(apart);
  float gap = 0.118 * apartSq * apartSqrt;
  float dGapDx = -(0.118 * 2.5 / 0.18) * apart * apartSqrt;
  float subSlope = slope + dGapDx * frame.y / frame.x;
  float subNorm = sqrt(1.0 + square(subSlope));
  float dSub = (y - (crest + gap)) / subNorm;

  float leftEdgeSoft = 1.0 - smoothstep(0.0, 0.12, p.x);
  float subUpperRadius = mix(0.009, 0.024, leftEdgeSoft);
  float aboveSub = max(-dSub, 0.0);
  float subUpper = mix(
    exp(-square(aboveSub / subUpperRadius)),
    exp(-aboveSub / (subUpperRadius * 1.35)),
    0.35 * leftEdgeSoft
  );

  float subDown = mix(0.018, 0.088, 1.0 - smoothstep(0.03, 0.24, p.x));
  float belowSub = max(dSub, 0.0);
  float subLower = 0.55 * exp(-square(belowSub / (subDown * 0.55)))
                 + 0.45 * exp(-belowSub / subDown);

  float subProfile = dSub < 0.0 ? subUpper : subLower;
  float subShimmer = 0.88 + 0.24 * (0.5 + 0.5 * sin(p.x * 14.0 - time * 1.3));
  float subStrength = mix(0.36, 0.46, smoothstep(0.0, 0.16, p.x))
    * (1.0 - smoothstep(0.18, 0.27, p.x))
    * subShimmer;
  float lowerBranch = subStrength * subProfile;
  light = max(light, lowerBranch);

  // Sliding specular glint along the upper ridge
  float glintPos = mix(0.16, 0.72, 0.5 + 0.5 * sin(time * 0.42));
  float glint = exp(-square((p.x - glintPos) / 0.15));
  float streakGain = smoothstep(0.20, 0.42, p.x) * (1.0 - smoothstep(0.54, 0.72, p.x));
  float streakWidth = mix(0.0042, 0.012, smoothstep(0.42, 0.68, p.x)) * (0.85 + 0.35 * shimmer1);
  float streak = (0.20 + 0.26 * glint + 0.08 * shimmer2)
    * exp(-square((d + 0.003) / streakWidth))
    * streakGain;

  return vec2(min(light + streak, 1.0), streak);
}

// Returns vec2(intensity, specularStreak)
vec2 bottomWave(vec2 p) {
  float dx = p.x - 0.55 - 0.022 * sin(time * 0.31);
  float k = dx < 0.0 ? 3.8 : 1.15;
  float ridge = 0.68 + k * dx * dx
    + 0.020 * sin(p.x * 6.0 + time * 0.55)
    + 0.012 * cos(p.x * 11.5 - time * 0.42);
  float d = (p.y - ridge) / sqrt(1.0 + square(2.0 * k * dx));

  float waveFlow = 0.5 + 0.5 * sin(p.x * 8.0 - time * 1.05 + 1.2);
  float strength = mix(0.92, 0.32, smoothstep(0.6, 1.0, p.x)) * (0.88 + 0.22 * waveFlow);
  float glow = d < 0.0 ? exp(-square(d / 0.13)) : exp(-square(d / 0.065));
  float light = glow * strength;

  light = max(light, 0.4 * exp(-square((p.x - 0.24) / 0.15)
    - square((p.y - 0.66 - 0.025 * sin(time * 0.4)) / 0.22)));
  float body = smoothstep(0.0, 0.16, d) * (1.0 - smoothstep(0.55, 1.05, p.x));
  light = max(light, body * mix(0.34, 0.2, p.y));

  // Keep corners dark enough for UI text
  float corner = smoothstep(0.28, 0.46, abs(p.y - 0.5))
    * smoothstep(0.2, 0.42, abs(p.x - 0.5));
  light *= 1.0 - 0.9 * corner;

  // Keep the center clean for the logo
  float core = 1.0 - smoothstep(0.7, 1.7, length((p - 0.5) / vec2(0.26, 0.13)));
  light *= 1.0 - core;

  // Gliding highlight inside the bottom crest
  float streakCenter = 0.52 + 0.09 * sin(time * 0.45 + 1.8);
  float streakPulse = 0.56 + 0.32 * (0.5 + 0.5 * cos(p.x * 12.0 - time * 1.5));
  float streak = streakPulse
    * exp(-square(d / 0.0042))
    * exp(-square((p.x - streakCenter) / 0.11));
  light += streak;

  return vec2(light * 0.55, streak * 0.55);
}

void main() {
  // Rendered bottom-up into the texture, so it samples back the right way up
  vec2 p = (gl_FragCoord.xy / target * size - 0.5 * size) / frame + 0.5;
  p.y = 1.0 - p.y;

  vec2 topRes = topWave(p);
  vec2 botRes = bottomWave(p);
  float top = topRes.x;
  float bottom = botRes.x;

  float v = top + bottom - top * bottom;
  float specular = clamp(topRes.y + botRes.y, 0.0, 1.0);

  gl_FragColor = vec4(v, specular, 0.0, 1.0);
}
`;
