import { COMPOSITE_SHADER } from "../config/composite-shader";
import { FIELD_SHADER } from "../config/field-shader";
import { CURVE_SAMPLES } from "../config/hero-wave";
import { INNER_RING, OUTER_RING, SPOKES } from "../config/hero-wheel";
import { buildCurvePixels } from "./build-curve-pixels";
import { createProgram } from "./create-program";
import { createTexture } from "./create-texture";
import type { HeroSizes } from "./hero-sizes";
import type { IntroState } from "./intro-state";

export interface HeroFrame {
  readonly time: number;
  readonly angle: number;
  readonly intro: IntroState;
  readonly waves: boolean;
}

export interface HeroRenderer {
  readonly resize: (sizes: HeroSizes) => void;
  readonly setColors: (base: Rgb, negative: Rgb) => void;
  readonly draw: (frame: HeroFrame) => void;
  readonly dispose: () => void;
}

type Rgb = readonly [number, number, number];

const SPEEDS = [INNER_RING.speed, OUTER_RING.speed, SPOKES.speed] as const;

export function createHeroRenderer(
  canvas: HTMLCanvasElement,
): HeroRenderer | null {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });

  if (!gl) {
    return null;
  }

  const waves = createProgram(gl, FIELD_SHADER);
  const screen = createProgram(gl, COMPOSITE_SHADER);

  if (waves === null || screen === null) {
    return null;
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const curves = createTexture(gl);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    CURVE_SAMPLES,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    buildCurvePixels(),
  );

  const field = createTexture(gl);
  const framebuffer = gl.createFramebuffer();
  const at = (program: WebGLProgram, name: string) =>
    gl.getUniformLocation(program, name);
  const wavesAt = {
    size: at(waves, "size"),
    target: at(waves, "target"),
    frame: at(waves, "frame"),
    time: at(waves, "time"),
  };
  const screenAt = {
    size: at(screen, "size"),
    target: at(screen, "target"),
    frame: at(screen, "frame"),
    time: at(screen, "time"),
    base: at(screen, "base"),
    negative: at(screen, "negative"),
    iris: at(screen, "iris"),
    scale: at(screen, "scale"),
    turns: at(screen, "turns"),
  };
  let sizes: HeroSizes | null = null;

  return {
    resize(next) {
      sizes = next;
      [canvas.width, canvas.height] = next.target;

      gl.bindTexture(gl.TEXTURE_2D, field);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        ...next.field,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        null,
      );
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        field,
        0,
      );

      gl.useProgram(waves);
      gl.uniform2f(wavesAt.size, ...next.size);
      gl.uniform2f(wavesAt.target, ...next.field);
      gl.uniform2f(wavesAt.frame, ...next.frame);

      gl.useProgram(screen);
      gl.uniform2f(screenAt.size, ...next.size);
      gl.uniform2f(screenAt.target, ...next.target);
      gl.uniform2f(screenAt.frame, ...next.frame);
      gl.uniform1f(screenAt.scale, next.scale);
    },

    setColors(base, negative) {
      gl.useProgram(screen);
      gl.uniform3f(screenAt.base, ...base);
      gl.uniform3f(screenAt.negative, ...negative);
    },

    draw({ time, angle, intro, waves: moved }) {
      if (sizes === null) {
        return;
      }

      if (moved) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        gl.viewport(0, 0, ...sizes.field);
        gl.bindTexture(gl.TEXTURE_2D, curves);
        gl.useProgram(waves);
        gl.uniform1f(wavesAt.time, time);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      const [inner, outer, spokes] = SPEEDS.map(
        (speed) => (((angle + intro.turn) * speed) / 180) * Math.PI,
      ) as [number, number, number];

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, ...sizes.target);
      gl.bindTexture(gl.TEXTURE_2D, field);
      gl.useProgram(screen);
      gl.uniform1f(screenAt.time, time);
      gl.uniform1f(screenAt.iris, intro.iris);
      gl.uniform3f(screenAt.turns, inner, outer, spokes);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },

    dispose() {
      gl.deleteFramebuffer(framebuffer);
      gl.deleteTexture(field);
      gl.deleteTexture(curves);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(waves);
      gl.deleteProgram(screen);
    },
  };
}
