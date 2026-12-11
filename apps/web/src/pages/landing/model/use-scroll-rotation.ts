import { type RefObject, useEffect, useRef } from "react";

const DEGREES_PER_PIXEL = 0.08;
const EASING = 0.07;

/** Turns every `[data-spin]` child with the page scroll, trailing it softly. */
export function useScrollRotation(): RefObject<SVGSVGElement | null> {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let angle = window.scrollY * DEGREES_PER_PIXEL;

    const step = (): void => {
      const rest = window.scrollY * DEGREES_PER_PIXEL - angle;
      angle += rest * EASING;

      for (const part of ref.current?.querySelectorAll<SVGElement>(
        "[data-spin]",
      ) ?? []) {
        const turn = angle * Number(part.getAttribute("data-spin"));
        part.setAttribute("transform", `rotate(${String(turn)})`);
      }

      frame = Math.abs(rest) > 0.05 ? requestAnimationFrame(step) : 0;
    };
    const onScroll = (): void => {
      frame ||= requestAnimationFrame(step);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return ref;
}
