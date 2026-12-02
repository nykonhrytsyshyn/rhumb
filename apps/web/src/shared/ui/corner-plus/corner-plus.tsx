import type { JSX } from "react";

import { cn } from "@shared/lib/cn";

export interface CornerPlusProps {
  readonly top?: string;
  readonly left?: string;
  readonly className?: string;
}

export function CornerPlus({
  top,
  left,
  className,
}: CornerPlusProps): JSX.Element {
  return (
    <span
      aria-hidden="true"
      className={cn("corner-plus", className)}
      style={{ top, left }}
    />
  );
}
