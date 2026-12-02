import { type JSX, useLayoutEffect, useRef } from "react";

import { FlowLines } from "@shared/ui/flow-lines";

import { resolveIntroTarget } from "../lib/intro-target";

export interface HeroIntroProps {
  readonly onDone: () => void;
}

const DURATION = 1700;

const SCROLL_KEYS = new Set([
  " ",
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
]);

export function HeroIntro({ onDone }: HeroIntroProps): JSX.Element {
  const logo = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = logo.current;

    if (element === null || typeof element.animate !== "function") {
      onDone();

      return;
    }

    let cancelled = false;
    let animation: Animation | undefined;

    const preventScroll = (event: Event): void => {
      event.preventDefault();
    };
    const preventScrollKey = (event: KeyboardEvent): void => {
      if (SCROLL_KEYS.has(event.key)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKey);

    const frame = requestAnimationFrame(() => {
      if (cancelled) {
        return;
      }

      const overview = document.getElementById("overview");
      const heroLogo = document.getElementById("hero-logo");
      const cornerLogo = document.getElementById("corner-logo");

      const overviewRect = overview?.getBoundingClientRect();
      const heroRect = heroLogo?.getBoundingClientRect();

      const kind = resolveIntroTarget({
        overviewBottom: overviewRect?.bottom ?? 0,
        heroTop: heroRect?.top ?? 0,
        heroBottom: heroRect?.bottom ?? 0,
        viewportHeight: window.innerHeight,
      });

      const target =
        kind === "hero" ? heroLogo : kind === "corner" ? cornerLogo : null;
      const rect = target?.getBoundingClientRect();

      if (rect === undefined || rect.width <= 0 || rect.height <= 0) {
        onDone();

        return;
      }

      element.style.left = `${String(rect.left)}px`;
      element.style.top = `${String(rect.top)}px`;
      element.style.width = `${String(rect.width)}px`;

      const scale = Math.min(window.innerWidth * 0.78, 620) / rect.width;
      const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
      const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);
      const start = `translate(${String(dx)}px, ${String(dy)}px) scale(${String(scale)})`;

      animation = element.animate(
        [
          {
            opacity: 0,
            transform: `${start} scale(0.94)`,
            offset: 0,
            easing: "ease-out",
          },
          {
            opacity: 1,
            transform: start,
            offset: 0.3,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          },
          { opacity: 1, transform: "none", offset: 0.88 },
          { opacity: 0, transform: "none", offset: 1 },
        ],
        { duration: DURATION, fill: "forwards" },
      );

      animation.onfinish = onDone;
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKey);
      animation?.cancel();
    };
  }, [onDone]);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-200 touch-none">
      <div className="intro-curtain absolute inset-0 overflow-hidden bg-background">
        <FlowLines className="opacity-70" />
      </div>

      <div ref={logo} className="fixed opacity-0">
        <img
          src="/assets/logo/logo-text-light.png"
          width={1900}
          height={454}
          alt=""
          className="h-auto w-full dark:hidden"
        />
        <img
          src="/assets/logo/logo-text-dark.png"
          width={2850}
          height={681}
          alt=""
          className="hidden h-auto w-full dark:block"
        />
      </div>
    </div>
  );
}
