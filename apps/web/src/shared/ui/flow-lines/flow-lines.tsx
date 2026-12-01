import type { JSX } from "react";

import { cn } from "@shared/lib/cn";

export interface FlowLinesProps {
  readonly className?: string;
}

export function FlowLines({ className }: FlowLinesProps): JSX.Element {
  return (
    <div
      aria-hidden="true"
      className={cn("flow-lines absolute inset-0", className)}
    />
  );
}
