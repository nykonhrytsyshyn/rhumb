import { type RefObject, useEffect, useRef } from "react";

import { pageScrollY } from "@shared/lib/page-scroll";

import { DEGREES_PER_PIXEL, EASING } from "../../config/hero";
import { createHeroRenderer } from "../../lib/hero-renderer";
import { heroSizes } from "../../lib/hero-renderer";
import { introState } from "../../lib/intro";
import { readThemeColor } from "../../lib/read-theme-color";

const WAVE_INTERVAL = 1000 / 30;

export interface UseHeroCanvasOptions {
  readonly introPlaying: boolean;
  readonly onIntroDone?: (() => void) | undefined;
}

export function useHeroCanvas({
  introPlaying,
  onIntroDone,
}: UseHeroCanvasOptions): RefObject<HTMLCanvasElement | null> {
  const ref = useRef<HTMLCanvasElement>(null);
  const intro = useRef({ playing: introPlaying, done: onIntroDone });

  useEffect(() => {
    intro.current = { playing: introPlaying, done: onIntroDone };
  }, [introPlaying, onIntroDone]);

  useEffect(() => {
    const canvas = ref.current;
    const renderer = canvas === null ? null : createHeroRenderer(canvas);

    if (canvas === null || renderer === null) {
      intro.current.done?.();

      return;
    }

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let startedAt: number | null = null;
    let wavesAt = Number.NEGATIVE_INFINITY;
    let waveTime = 0;
    let angle = calm ? 0 : pageScrollY() * DEGREES_PER_PIXEL;
    let stale = true;

    const draw = (now: number): void => {
      if (width === 0 || height === 0) {
        return;
      }

      const rest = calm ? 0 : pageScrollY() * DEGREES_PER_PIXEL - angle;
      const easing = Math.abs(rest) > 0.05;

      if (easing) {
        angle += rest * EASING;
      }

      let state = introState(null);

      if (intro.current.playing) {
        startedAt ??= now;
        state = introState((now - startedAt) / 1000);

        if (state.done) {
          intro.current.playing = false;
          intro.current.done?.();
        }
      }

      const waves = stale || (!calm && now - wavesAt >= WAVE_INTERVAL - 1);

      if (!waves && !easing && state.done) {
        return;
      }

      if (waves) {
        wavesAt = now;
        waveTime = calm ? 0 : now / 1000;
        stale = false;
      }

      renderer.draw({ time: waveTime, angle, intro: state, waves });
    };
    const loop = (now: number): void => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const restart = (): void => {
      cancelAnimationFrame(raf);
      stale = true;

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
      renderer.resize(heroSizes(width, height, window.devicePixelRatio));

      return true;
    };
    const paint = (): void => {
      renderer.setColors(
        readThemeColor("--background"),
        readThemeColor("--foreground"),
      );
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
      renderer.dispose();
    };
  }, []);

  return ref;
}
