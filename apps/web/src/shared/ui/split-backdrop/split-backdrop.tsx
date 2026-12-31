import type { JSX } from "react";

import { cn } from "@shared/lib/cn";

export interface SplitBackdropProps {
  readonly axis: "x" | "y";
  readonly size: string;
  readonly className?: string;
}

export function SplitBackdrop({
  axis,
  size,
  className,
}: SplitBackdropProps): JSX.Element {
  const horizontal = axis === "x";

  return (
    <div aria-hidden="true" className={cn("absolute inset-0", className)}>
      <div
        className={cn(
          "absolute bottom-0 left-0 bg-black/20",
          horizontal ? "top-0" : "right-0",
        )}
        style={horizontal ? { width: size } : { height: size }}
      />
      <div
        className={cn(
          "absolute top-0 right-0 bg-black/20 backdrop-blur-sm",
          horizontal ? "bottom-0" : "left-0",
        )}
        style={horizontal ? { left: size } : { bottom: size }}
      />
    </div>
  );
}
