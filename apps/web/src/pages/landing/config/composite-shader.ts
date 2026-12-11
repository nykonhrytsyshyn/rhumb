import { INNER_RING, OUTER_RING, SPOKES } from "./hero-wheel";

// The sharp part, cheap enough for every screen pixel: colours, film grain, the
// intro iris and the dashed wheel. Positions are in CSS pixels, y down.
export const COMPOSITE_SHADER = `
precision highp float;
uniform sampler2D field;
uniform vec2 size;
uniform vec2 target;
uniform vec2 frame;
uniform float time;
uniform vec3 base;
uniform vec3 negative;
uniform float iris;
uniform float scale;
uniform vec3 turns;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// A one pixel wide stroke, dashed 3 on and 3 off along its length
float dash(float distance, float along) {
  float ratio = target.x / size.x;
  float width = clamp(0.5 + (0.5 - abs(distance)) * ratio, 0.0, 1.0);
  float phase = mod(along, 6.0);
  // Distance from the middle of the nearest dash, wrapping around the period
  float middle = abs(mod(phase + 1.5, 6.0) - 3.0);
  float on = clamp(0.5 + (1.5 - middle) * ratio, 0.0, 1.0);
  return width * on;
}

float ring(vec2 q, float radius, float turn) {
  float r = radius * scale;
  float distance = length(q) - r;
  if (abs(distance) > 2.0) return 0.0;
  return dash(distance, mod(atan(q.y, q.x) - turn, 6.2831853) * r);
}

float spokes(vec2 q, float turn) {
  float coverage = 0.0;
  for (int i = 0; i < ${String(SPOKES.count)}; i++) {
    float angle = turn + float(i) * ${(Math.PI / SPOKES.count).toFixed(7)};
    vec2 axis = vec2(cos(angle), sin(angle));
    float distance = dot(q, vec2(-axis.y, axis.x));
    if (abs(distance) > 2.0) continue;
    float line = dash(distance, dot(q, axis) + 900.0 * scale);
    coverage += line * (1.0 - coverage);
  }
  return coverage;
}

void main() {
  vec2 css = gl_FragCoord.xy / target * size;
  vec4 sampled = texture2D(field, gl_FragCoord.xy / target);
  float v = sampled.r;
  float specular = sampled.g;

  vec2 p = (css - 0.5 * size) / frame + 0.5;
  p.y = 1.0 - p.y;

  // Fine film grain + directional wave micro-sparkle
  float rnd = hash(floor(css) + 0.5);
  float grain = rnd - 0.5;
  float shimmerWave = 0.5 + 0.5 * sin(p.x * 10.0 - p.y * 6.0 - time * 1.4 + rnd * 6.2831);
  float edge = v * (1.0 - v);
  v += (grain * (0.075 + edge * 0.42) + (shimmerWave - 0.5) * edge * 0.14)
    * smoothstep(0.0, 0.08, v);
  v = clamp(v, 0.0, 1.0);

  vec3 col = mix(base, negative, v);

  // Subtle liquid-chrome / pearlescent sheen on moving highlights
  float phase = p.x * 5.0 - p.y * 3.0 - time * 0.7 + v * 2.5;
  vec3 pearl = 0.5 + 0.5 * cos(phase + vec3(0.0, 0.6, 1.3));
  float contrast = length(negative - base) * 0.577;
  float sheenMask = (edge * 0.35 + specular * 0.65) * contrast;
  col = clamp(mix(col, col + (pearl - 0.5) * 0.14, sheenMask), 0.0, 1.0);

  // The intro opens a soft hole in the plain background over the gradient
  vec2 q = vec2(css.x, size.y - css.y) - 0.5 * size;
  float reach = length(q) / length(0.5 * size);
  col = mix(col, base, clamp((reach - iris) / 0.3, 0.0, 1.0));

  float inner = ring(q, ${INNER_RING.radius.toFixed(1)}, turns.x) * ${String(INNER_RING.opacity)};
  float outer = ring(q, ${OUTER_RING.radius.toFixed(1)}, turns.y) * ${String(OUTER_RING.opacity)};
  float lines = inner + outer * (1.0 - inner);
  float spoke = spokes(q, turns.z) * ${String(SPOKES.opacity)};
  lines += spoke * (1.0 - lines);

  // The same result as white strokes blended with "difference"
  gl_FragColor = vec4(mix(col, 1.0 - col, lines), 1.0);
}
`;
