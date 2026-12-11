import { type RefObject, useEffect, useRef } from "react";

import { createGradientProgram } from "../lib/create-gradient-program";
import { gradientFrameSize } from "../lib/gradient-frame";
import { readThemeColor } from "../lib/read-theme-color";

export function useParticleGradient(): RefObject<HTMLCanvasElement | null> {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false });

    if (!canvas || !gl) {
      return;
    }

    const program = createGradientProgram(gl);

    if (program === null) {
      return;
    }

    const buffer = gl.createBuffer();

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );

    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const size = gl.getUniformLocation(program, "size");
    const frameSize = gl.getUniformLocation(program, "frame");
    const time = gl.getUniformLocation(program, "time");
    const base = gl.getUniformLocation(program, "base");
    const negative = gl.getUniformLocation(program, "negative");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    let visible = true;

    const draw = (now: number): void => {
      if (width === 0 || height === 0) {
        return;
      }

      gl.uniform1f(time, calm ? 0 : now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number): void => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const restart = (): void => {
      cancelAnimationFrame(raf);

      if (calm) {
        draw(0);
      } else if (visible) {
        raf = requestAnimationFrame(loop);
      }
    };
    const syncSize = (): boolean => {
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;

      if (
        nextWidth === 0 ||
        nextHeight === 0 ||
        (nextWidth === width && nextHeight === height)
      ) {
        return false;
      }

      width = nextWidth;
      height = nextHeight;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(size, width, height);
      gl.uniform2f(frameSize, ...gradientFrameSize(width, height));

      return true;
    };
    const paint = (): void => {
      gl.uniform3f(base, ...readThemeColor("--background"));
      gl.uniform3f(negative, ...readThemeColor("--foreground"));
      restart();
    };
    const resize = new ResizeObserver(() => {
      if (syncSize()) {
        restart();
      }
    });
    const theme = new MutationObserver(paint);
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      restart();
    });

    syncSize();
    paint();
    resize.observe(canvas);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
    onScreen.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      theme.disconnect();
      onScreen.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return ref;
}
