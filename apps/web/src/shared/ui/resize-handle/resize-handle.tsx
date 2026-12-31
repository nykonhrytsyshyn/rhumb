import type { CSSProperties, JSX } from "react";

import { cn } from "@shared/lib/cn";

export interface ResizeHandleProps {
  readonly axis: "x" | "y";
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly label: string;
  readonly onValueChange: (value: number) => void;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export function ResizeHandle({
  axis,
  value,
  min,
  max,
  label,
  onValueChange,
  className,
  style,
}: ResizeHandleProps): JSX.Element {
  const horizontal = axis === "x";

  function resize(next: number): void {
    onValueChange(Math.round(Math.min(max, Math.max(min, next)) * 10) / 10);
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-orientation={horizontal ? "horizontal" : "vertical"}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.round(value)}
      className={cn(
        "group pointer-events-auto absolute flex touch-none items-center justify-center outline-none",
        horizontal
          ? "inset-y-0 w-6 -translate-x-1/2 cursor-col-resize"
          : "inset-x-0 h-8 translate-y-1/2 cursor-row-resize",
        className,
      )}
      style={style}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.setAttribute("data-dragging", "");
      }}
      onLostPointerCapture={(event) => {
        event.currentTarget.removeAttribute("data-dragging");
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          resize(
            horizontal
              ? (event.clientX / window.innerWidth) * 100
              : (1 - event.clientY / window.innerHeight) * 100,
          );
        }
      }}
      onKeyDown={(event) => {
        const [less, more] = horizontal
          ? ["ArrowLeft", "ArrowRight"]
          : ["ArrowDown", "ArrowUp"];

        if (event.key === less || event.key === more) {
          event.preventDefault();
          resize(value + (event.key === more ? 2 : -2));
        }
      }}
    >
      <span
        className={cn(
          "absolute bg-primary/80",
          horizontal ? "inset-y-0 w-0.5" : "inset-x-0 h-0.5",
        )}
      />
      <span
        className={cn(
          "relative rounded-full border-2 border-background bg-primary transition-transform group-hover:scale-125 group-focus-visible:ring-3 group-focus-visible:ring-ring/50",
          horizontal ? "h-12 w-2.5" : "h-2.5 w-12",
        )}
      />
    </div>
  );
}
