import {
  type PointerEvent,
  type RefObject,
  type WheelEvent,
  useRef,
} from "react";

const SWIPE_DISTANCE = 24;
const SNAPS = ["closed", "half", "full"] as const;

export type SheetSnap = (typeof SNAPS)[number];

export interface SheetHandleProps {
  readonly onPointerDown: (event: PointerEvent) => void;
  readonly onPointerMove: (event: PointerEvent) => void;
  readonly onPointerUp: (event: PointerEvent) => void;
  readonly onPointerCancel: () => void;
  readonly onWheel: (event: WheelEvent) => void;
}

interface Drag {
  readonly y: number;
  readonly visible: number;
  readonly heights: readonly [number, number, number] | null;
}

export function stepSnap(snap: SheetSnap, step: 1 | -1): SheetSnap {
  return SNAPS[SNAPS.indexOf(snap) + step] ?? snap;
}

export function toggleSnap(snap: SheetSnap): SheetSnap {
  return snap === "half" ? "closed" : "half";
}

function measure(
  panel: HTMLElement | null,
  handle: EventTarget,
  halfPercent: number,
): Pick<Drag, "visible" | "heights"> {
  const parent = panel?.parentElement;

  if (!panel || !parent || !(handle instanceof HTMLElement)) {
    return { visible: 0, heights: null };
  }

  const { bottom, height } = parent.getBoundingClientRect();
  const value = getComputedStyle(panel).getPropertyValue("--top-inset").trim();
  const inset = (parseFloat(value) || 0) * (value.endsWith("rem") ? 16 : 1);

  return {
    visible: bottom - panel.getBoundingClientRect().top,
    heights: [
      handle.offsetHeight,
      (height * halfPercent) / 100,
      height - inset,
    ],
  };
}

function release(panel: HTMLElement | null): void {
  panel?.style.removeProperty("transition");
  panel?.style.removeProperty("height");
  panel?.style.removeProperty("translate");
}

function settle(snap: SheetSnap, drag: Drag, distance: number): SheetSnap {
  const step = distance < 0 ? 1 : -1;

  if (drag.heights === null) {
    return stepSnap(snap, step);
  }

  const end = drag.visible - distance;
  const gaps = drag.heights.map((height) => Math.abs(height - end));
  const nearest = SNAPS[gaps.indexOf(Math.min(...gaps))] ?? snap;

  return nearest === snap ? stepSnap(snap, step) : nearest;
}

export function useSheetGestures(
  snap: SheetSnap,
  onSnapChange: (snap: SheetSnap) => void,
  panelRef: RefObject<HTMLElement | null>,
  halfPercent: number,
): SheetHandleProps {
  const drag = useRef<Drag | null>(null);

  return {
    onPointerDown: (event) => {
      if (event.currentTarget instanceof HTMLElement) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }

      drag.current = {
        y: event.clientY,
        ...measure(panelRef.current, event.currentTarget, halfPercent),
      };
    },
    onPointerMove: (event) => {
      const panel = panelRef.current;
      const start = drag.current;

      if (!panel || !start?.heights) {
        return;
      }

      const [closed, half, full] = start.heights;
      const visible = Math.min(
        full,
        Math.max(closed, start.visible + start.y - event.clientY),
      );

      panel.style.transition = "none";
      panel.style.height = `${String(Math.max(visible, half))}px`;
      panel.style.translate = `0 ${String(Math.max(half - visible, 0))}px`;
    },
    onPointerUp: (event) => {
      const start = drag.current;

      if (start === null) {
        return;
      }

      drag.current = null;
      release(panelRef.current);

      const distance = event.clientY - start.y;

      onSnapChange(
        Math.abs(distance) < SWIPE_DISTANCE
          ? toggleSnap(snap)
          : settle(snap, start, distance),
      );
    },
    onPointerCancel: () => {
      drag.current = null;
      release(panelRef.current);
    },
    onWheel: (event) => {
      if (event.deltaY > 0 && snap === "closed") {
        onSnapChange("half");
      } else if (event.deltaY < 0) {
        onSnapChange(stepSnap(snap, -1));
      }
    },
  };
}
